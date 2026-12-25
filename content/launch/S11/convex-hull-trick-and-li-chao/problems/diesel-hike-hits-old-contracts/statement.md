A village keeps a board of harvesting contracts. A contract has a fixed charge `f` and an hourly rate `r`, so `h` hours of work on it cost `f + r * h`. The board is empty at first. Then `q` events happen, one after another:

- `1 f r`: a new contract is pinned on the board.
- `2 d e`: diesel gets costlier. **Every contract on the board right now** raises its hourly rate by `d` and its fixed charge by `e`. Contracts pinned later are not affected.
- `3 h`: a farmer asks for the smallest cost of `h` hours among all contracts on the board. The answer is `-1` if the board is empty.

A contract is never removed, and asking does not use it up. Price rises add up: an old contract may be raised many times.

**Answer every event of type 3.**

Write the function `cheapestQuotes(q, kind, x, y)` (in Python and C: `cheapest_quotes`): event `i` has type `kind[i]` and numbers `x[i]`, `y[i]` (`y[i]` is 0 for type 3). Return the answers in order.
