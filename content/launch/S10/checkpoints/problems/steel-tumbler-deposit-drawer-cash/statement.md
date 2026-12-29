Find the least cash the drawer needs at the start so it never goes below zero.

- There are `n` people in a line, served in order. Person `i` has a number `x[i]`:
  - `x[i] > 0`: they **pay** `x[i]` rupees into the drawer;
  - `x[i] < 0`: they must **get** `-x[i]` rupees from it;
  - `x[i] = 0`: no money moves.
- Before opening, you may move **at most one** person to the front. The others keep their order.

**Find the smallest starting cash.**

Write the function `smallestCash(x)` (in Python and C: `smallest_cash`) that returns it.
