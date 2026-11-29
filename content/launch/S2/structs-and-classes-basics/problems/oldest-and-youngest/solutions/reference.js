const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Two running bests in one loop. Strict > and < keep the first person on a tie.
// Returns both indexes in one array: [oldest, youngest].
function oldestAndYoungest(people) {
  let old = 0;
  let young = 0;
  for (let i = 1; i < people.length; i++) {
    if (people[i].age > people[old].age) old = i;
    if (people[i].age < people[young].age) young = i;
  }
  return [old, young];
}

const n = Number(data[0]);
const people = [];
for (let i = 0; i < n; i++) people.push({ name: data[1 + 2 * i], age: Number(data[2 + 2 * i]) });
const [old, young] = oldestAndYoungest(people);
process.stdout.write(people[old].name + "\n" + people[young].name + "\n");
