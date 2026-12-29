Find new places `p_1, ..., p_n` that follow a plan of directions and need exactly `S` steps, or say that there are none.

- `n` numbered tiles lie in a row. The tile now at place `i` goes to a new place `p_i`, and `p` is a permutation of `1..n`.
- The plan is a string `s` of length `n`: if `s_i` is `+`, the tile must go **right** (`p_i > i`); if `-`, it must go **left** (`p_i < i`).
- So no tile stays where it is.
- Carrying a tile from `i` to `p_i` takes `|p_i − i|` steps, and the total must be **exactly `S`**.

Any valid answer is accepted.

Write the function `carryTiles(s, S)` (in Python and C: `carry_tiles`). **Return `p`, or an empty list (in C: `NULL`) if there is no valid `p`.**
