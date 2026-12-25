const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");

function adopt(species, name) {
    const animal = Object.create(species);
    animal.name = name;
    animal.sound = species.sound;
    animal.eaten = 0;
    return animal;
}

function feed() {
    this.eaten += this.meal;
    return this.name + " ate " + this.eaten;
}
function speak() {
    return this.name + " " + this.sound + " " + Object.keys(this).length;
}
const lion = { sound: "roar", meal: 7, feed: feed, speak: speak };
const peacock = { sound: "pihu", meal: 2, feed: feed, speak: speak };
const elephant = { sound: "toot", meal: 20, feed: feed, speak: speak };
const cub = Object.create(lion);
cub.meal = 3;
const species = [lion, peacock, elephant, cub];

const q = Number(lines[0]);
const animals = [];
const out = [];
for (let i = 1; i <= q; i++) {
    const p = lines[i].split(" ");
    if (p[0] === "1") {
        animals.push(adopt(species[Number(p[1]) - 1], p[2]));
        out.push("animal " + animals.length);
    } else if (p[0] === "2") out.push(animals[Number(p[1]) - 1].feed());
    else if (p[0] === "3") out.push(animals[Number(p[1]) - 1].speak());
    else if (p[0] === "4") {
        species[Number(p[1]) - 1].sound = p[2];
        out.push("new sound");
    } else {
        animals[Number(p[1]) - 1].meal = Number(p[2]);
        out.push("new diet");
    }
}
console.log(out.join("\n"));
