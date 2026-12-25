const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class DishBoard {
  order(dish) { return 0; }
  cancel(dish) { return 0; }
  drop(dish) { return 0; }
  hottest() { return 0; }
  coldest() { return 0; }
}

// read the input, solve, print
