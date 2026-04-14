// // console.log(Firebase);

// // storing different restaurants in firestore

// // create restaurant objects, then those objects will become documents on firestore

// let d10 = {
//   id: "d10",
//   name: "nonnas kitchen",
//   location: {
//     city: "london",
//     country: "uk",
//   },
//   style: ["italian", "chinese"],
// };

// // store the object d10 into firestore
// // add() or set()
// // db.collection("restaurants").add(d10);

// // set() allows you to add your own document id
// db.collection("restaurants").doc("d10").set(d10);

// let d11 = {
//   name: "pizza place",
//   location: {
//     city: "madison",
//     country: "usa",
//   },
//   style: ["italian"],
//   noise_level: "low",
//   price_range: "average",
// };

// // store the object d11 into firestore
// db.collection("restaurants").doc("d11").set(d11);

// // retrieve data from a collection - get()
// db.collection("myrestaurants")
//   .get()
//   .then((data) => {
//     console.log(data.docs[0].data());
//   });

const output = document.createElement("div");
output.className = "section";
document.body.appendChild(output);

function addHeading(text) {
  const h2 = document.createElement("h2");
  h2.className = "title is-4";
  h2.textContent = text;
  output.appendChild(h2);
}

function showTeams(title, docs) {
  addHeading(title);

  if (docs.empty) {
    const p = document.createElement("p");
    p.textContent = "No results found.";
    output.appendChild(p);
    return;
  }

  const ul = document.createElement("ul");
  docs.forEach((doc) => {
    const team = doc.data();
    const li = document.createElement("li");
    li.textContent = `${team.teamName} | ${team.city}, ${team.country} | Fans: ${team.fans}M | Top scorers: ${team.topScorers.join(", ")}`;
    ul.appendChild(li);
  });
  output.appendChild(ul);
}

const team1 = {
  teamName: "Real Madrid",
  city: "Madrid",
  country: "Spain",
  topScorers: ["Ronaldo", "Benzema", "Hazard"],
  fans: 798,
};

const team2 = {
  teamName: "Barcelona",
  city: "Barcelona",
  country: "Spain",
  topScorers: ["Messi", "Suarez", "Puyol"],
  fans: 738,
};

const team3 = {
  teamName: "Manchester United",
  city: "Manchester",
  country: "England",
  topScorers: ["Cantona", "Rooney", "Ronaldo"],
  fans: 755,
};

const team4 = {
  teamName: "Manchester City",
  city: "Manchester",
  country: "England",
  topScorers: ["Sterling", "Aguero", "Haaland"],
  fans: 537,
};

const team5 = {
  teamName: "Brazil National Team",
  city: "Not applicable",
  country: "Brazil",
  topScorers: ["Ronaldinho", "Cafu", "Bebeto"],
  fans: 950,
};

const team6 = {
  teamName: "Argentina National Team",
  city: "Not applicable",
  country: "Argentina",
  topScorers: ["Messi", "Batistuta", "Maradona"],
  fans: 888,
};

const team7 = {
  teamName: "Atletico Madrid",
  city: "Madrid",
  country: "Spain",
  topScorers: ["Aragones", "Griezmann", "Torez"],
  fans: 400,
};

// TASK 1: ADDING DATA
// Uncomment this section one time to create/store the data

/*
db.collection("teams").doc("real_madrid").set(team1);
db.collection("teams").doc("barcelona").set(team2);
db.collection("teams").doc("manchester_united").set(team3);
db.collection("teams").doc("manchester_city").set(team4);
db.collection("teams").doc("brazil_national_team").set(team5);
db.collection("teams").doc("argentina_national_team").set(team6);
db.collection("teams").doc("atletico_madrid").set(team7);
*/

// TASK 2: QUERIES

db.collection("teams")
  .where("country", "==", "Spain")
  .get()
  .then((snapshot) => showTeams("1. All teams in Spain", snapshot));

db.collection("teams")
  .where("country", "==", "Spain")
  .where("city", "==", "Madrid")
  .get()
  .then((snapshot) => showTeams("2. All teams in Madrid, Spain", snapshot));

db.collection("teams")
  .where("city", "==", "Not applicable")
  .get()
  .then((snapshot) => showTeams("3. All national teams", snapshot));

db.collection("teams")
  .where("country", "!=", "Spain")
  .get()
  .then((snapshot) => showTeams("4. All teams not in Spain", snapshot));

db.collection("teams")
  .where("country", "not-in", ["Spain", "England"])
  .get()
  .then((snapshot) =>
    showTeams("5. All teams not in Spain or England", snapshot),
  );

db.collection("teams")
  .where("country", "==", "Spain")
  .where("fans", ">", 700)
  .get()
  .then((snapshot) =>
    showTeams("6. Teams in Spain with more than 700M fans", snapshot),
  );

db.collection("teams")
  .where("fans", ">=", 500)
  .where("fans", "<=", 600)
  .get()
  .then((snapshot) =>
    showTeams("7. Teams with fans between 500M and 600M", snapshot),
  );

db.collection("teams")
  .where("topScorers", "array-contains", "Ronaldo")
  .get()
  .then((snapshot) =>
    showTeams("8. Teams where Ronaldo is a top scorer", snapshot),
  );

db.collection("teams")
  .where("topScorers", "array-contains-any", ["Ronaldo", "Maradona", "Messi"])
  .get()
  .then((snapshot) =>
    showTeams(
      "9. Teams where Ronaldo, Maradona, or Messi is a top scorer",
      snapshot,
    ),
  );

// TASK 3A: UPDATING PRIMITIVE FIELDS
// Uncomment when ready to run updates

/*
db.collection("teams").doc("real_madrid").update({
  teamName: "Real Madrid FC",
  fans: 811
});

db.collection("teams").doc("barcelona").update({
  teamName: "FC Barcelona",
  fans: 747
});
*/

// TASK 3A: UPDATING ARRAYS
// Uncomment when ready to run updates

/*
db.collection("teams").doc("real_madrid").update({
  topScorers: firebase.firestore.FieldValue.arrayRemove("Hazard")
});

db.collection("teams").doc("real_madrid").update({
  topScorers: firebase.firestore.FieldValue.arrayUnion("Crispo")
});

db.collection("teams").doc("barcelona").update({
  topScorers: firebase.firestore.FieldValue.arrayRemove("Puyol")
});

db.collection("teams").doc("barcelona").update({
  topScorers: firebase.firestore.FieldValue.arrayUnion("Deco")
});
*/

// TASK 3B: ADD NEW COLOR OBJECT
// Uncomment when ready to run

/*
const realMadridColor = {
  color: {
    home: "White",
    away: "Black"
  }
};

const barcelonaColor = {
  color: {
    home: "Red",
    away: "Gold"
  }
};

db.collection("teams").doc("real_madrid").update(realMadridColor);
db.collection("teams").doc("barcelona").update(barcelonaColor);
*/

// TASK 3C AND 3D: UPDATE AWAY COLORS
// Uncomment when ready to run

/*
db.collection("teams").doc("real_madrid").update({
  "color.away": "Purple"
});

db.collection("teams").doc("barcelona").update({
  "color.away": "Pink"
});
*/
