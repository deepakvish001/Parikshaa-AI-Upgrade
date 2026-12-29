// The blood bank's own list of bags. "waiting" means that the lab has not decided yet.
const bags = { "PN-201": "waiting", "PN-202": "waiting", "PN-203": "waiting" };

export function clearBag(bag) {
  bags[bag] = "cleared";
}

export function rejectBag(bag) {
  bags[bag] = "rejected";
}

export function allBags() {
  return bags;
}
