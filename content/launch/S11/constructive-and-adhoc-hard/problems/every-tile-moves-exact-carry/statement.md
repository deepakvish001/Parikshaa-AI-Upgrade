An architect's workers have laid `n` numbered tiles in a row, but the pattern must change. The tile now at place `i` has to be carried to a new place `p_i`. Every place gets exactly one tile, so `p` is a permutation of `1..n`.

The plan is a string `s` of length `n`:

- if `s_i` is `+`, the tile at place `i` must go to the **right** (`p_i > i`);
- if `s_i` is `-`, it must go to the **left** (`p_i < i`).

No tile stays where it is. Carrying a tile from `i` to `p_i` is a walk of `|p_i − i|` steps. The workers are paid for **exactly `S`** steps in total.

**Give the new places `p_1, ..., p_n` that follow the plan and need exactly `S` steps, or say that there are none.** Any valid answer is accepted.

Write the function `carryTiles(s, S)` (in Python and C: `carry_tiles`) that returns `p`, or an empty list (in C: `NULL`) if there is no valid `p`.
