const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [index of the oldest person, index of the youngest person].
// On a tie, use the first such person.
function oldestAndYoungest(people) {
  // TODO: your code here
  return [0, 0];
}

const n = Number(data[0]);
const people = [];
for (let i = 0; i < n; i++) people.push({ name: data[1 + 2 * i], age: Number(data[2 + 2 * i]) });
const [old, young] = oldestAndYoungest(people);
process.stdout.write(people[old].name + "\n" + people[young].name + "\n");
