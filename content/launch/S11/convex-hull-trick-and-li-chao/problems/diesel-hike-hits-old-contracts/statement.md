A board holds harvesting contracts. A contract has a fixed charge `f` and an hourly rate `r`, so `h` hours cost `f + r * h`. The board is empty at first. `q` events follow:

- `1 f r`: a new contract is added.
- `2 d e`: **every contract on the board right now** raises its hourly rate by `d` and its fixed charge by `e`. Later contracts are not affected.
- `3 h`: what is the smallest cost of `h` hours among all contracts on the board? Answer `-1` if it is empty.

A contract is never removed, and asking does not use it up. Price rises add up.

**Answer every event of type 3.**

Write the function `cheapestQuotes(q, kind, x, y)` (in Python and C: `cheapest_quotes`): event `i` has type `kind[i]` and numbers `x[i]`, `y[i]` (`y[i]` is 0 for type 3). Return the answers in order.
