A food court lends steel tumblers. There are `n` people in one line at the deposit counter, served in order. Person `i` has a number `x[i]`:

- `x[i] > 0`: they take a tumbler and **pay** `x[i]` rupees into the cash drawer;
- `x[i] < 0`: they give a tumbler back and must **get** `-x[i]` rupees from the drawer;
- `x[i] = 0`: no money moves.

The drawer must never go below zero. Before opening, the manager may call **at most one** person to the front of the line. Everyone else keeps their order.

**Find the smallest amount of cash that must be in the drawer at the start.**

Write the function `smallestCash(x)` (in Python and C: `smallest_cash`) that returns it.
