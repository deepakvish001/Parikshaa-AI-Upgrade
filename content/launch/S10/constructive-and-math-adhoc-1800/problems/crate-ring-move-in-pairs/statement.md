Find the fewest moves that turn the tag string `s` into `t`.

- `n` crates stand in a **circle**, `n` is even. Crate `n` is next to crate `1`.
- Each has a tag `L` or `R`.
- One move picks **two neighbouring crates with the same tag** and changes both to the other letter.

**Find the fewest moves turning `s` into `t`, or `-1` if impossible.**

Write the function `fewestPairMoves(s, t)` (in Python and C: `fewest_pair_moves`).
