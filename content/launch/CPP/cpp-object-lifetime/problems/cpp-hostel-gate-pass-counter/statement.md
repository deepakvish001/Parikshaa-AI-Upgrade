A hostel gate issues passes. The warden wants to know how many pieces of paper are out, and how many passes were ever issued.

**Write the class `GatePass`.**

- `GatePass()` issues a new pass. Its number is 1 for the first pass, 2 for the next, and so on.
- Copying a pass makes a duplicate with the same number. A duplicate is a piece of paper, but not a new issue.
- A destroyed pass is no longer a piece of paper that is out.
- `int number() const` gives the number, `static int out()` the pieces of paper that exist now, `static int issued()` the passes ever issued.

The program keeps the pieces of paper in a list. After each request it prints `out issued`.
