For each question `l r`, find the fewest turns that make wheels `l` to `r` show `0`.

- A row has `n` wheels. Wheel `i` shows a number `a_i` from `0` to `k − 1`.
- One **turn** picks any block of neighbouring wheels and moves all of them one notch, forward (`x → x + 1`) or backward (`x → x − 1`), modulo `k`. So after `k − 1` comes `0`.
- A turn may use only wheels inside `l..r`.

The `q` questions are independent, and the wheels do not change between them.

Write the function `fewestTurns(k, a, queries)` (in Python and C: `fewest_turns`). **Return one answer per question.**
