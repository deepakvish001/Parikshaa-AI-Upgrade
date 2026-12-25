In the mandi, `n` crates stand in a **circle**, and `n` is even. Each crate carries a tag, `L` or `R`, that says for which pan of the big balance it is meant. Crate `n` stands next to crate `1`.

In one move the weighman picks **two neighbouring crates with the same tag** and changes both tags to the other letter.

The tags are now the string `s`, and the owner wants the string `t`. **Find the fewest moves that turn `s` into `t`, or `-1` if it cannot be done.**

Write the function `fewestPairMoves(s, t)` (in Python and C: `fewest_pair_moves`).
