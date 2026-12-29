There are `n` doors and `m` one-way corridors, numbered `1` to `m`. At every door, the number of corridors going out equals the number coming in. From door `1` every door can be reached.

Each door has a signboard pointing to one of its outgoing corridors, at first the one with the **smallest number**. A runner starts at door `1`. At every move the runner takes the corridor the current door's board points to. **The board then turns** to the next larger outgoing corridor of that door, and after the largest returns to the smallest.

You are given `q` move numbers. **For each number `t`, find the corridor taken in move `t`.** Moves are counted from `1`.

Write the function `signboardWalk(n, corridors, times)` (in Python and C: `signboard_walk`) that returns the `q` corridor numbers in order.
