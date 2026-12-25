const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Desk {
  constructor() {
    this.days = []; // [books, run]
  }

  // Return the run of the day that has just arrived.
  addDay(books) {
    const days = this.days;
    let run = 1;
    while (days.length > 0 && days[days.length - 1][0] <= books) {
      run += days.pop()[1];
    }
    days.push([books, run]);
    return run;
  }
}

const desk = new Desk();
console.log(data.slice(1).map((books) => desk.addDay(books)).join(" "));
