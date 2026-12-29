**Find the number on tile `k` of row `n` of a triangle of tiles, modulo `1000000007`.**

- Row `i` (from `0` to `n`) has `i + 1` tiles, numbered `0` to `i`.
- On the two slanting **edges**, for `i ≥ 1`: tile `0` of row `i` gets `left[i]` and tile `i` of row `i` gets `right[i]`. The top tile holds `0`.
- Every other tile gets the **sum of the two tiles just above it**: tile `j` of row `i` is tile `j − 1` plus tile `j` of row `i − 1`.

Write the function `wallTile(n, k, left, right)` (in Python and C: `wall_tile`).
