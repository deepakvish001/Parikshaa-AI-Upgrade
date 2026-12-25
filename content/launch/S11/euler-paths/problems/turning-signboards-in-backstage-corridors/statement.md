Behind a theatre stage there are `n` doors and `m` one-way corridors, numbered `1` to `m`. At every door, the number of corridors going out equals the number coming in. From door `1` you can reach every door.

Each door has a signboard that points to one of its outgoing corridors. At first it points to the one with the **smallest number**. A runner starts at door `1`. At every move the runner takes the corridor that the board of the current door points to. **The board then turns** to the next larger outgoing corridor of that door, and after the largest it returns to the smallest.

You are given `q` move numbers. **For each number `t`, find the corridor the runner takes in move `t`.** Moves are counted from `1`.

Write the function `signboardWalk(n, corridors, times)` (in Python and C: `signboard_walk`) that returns the `q` corridor numbers in order.
