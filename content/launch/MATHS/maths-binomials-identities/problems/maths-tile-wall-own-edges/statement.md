The class is painting a triangle of tiles on the school wall. Row `i` (from `0` to `n`) has `i + 1` tiles, numbered `0` to `i`. The teacher writes the numbers on the two slanting **edges**: tile `0` of row `i` gets `left[i]` and tile `i` of row `i` gets `right[i]`, for `i ≥ 1`. The top tile holds `0`.

Every other tile gets the **sum of the two tiles just above it**: tile `j` of row `i` is tile `j − 1` plus tile `j` of row `i − 1`.

**Find the number on tile `k` of row `n`, modulo `1000000007`.**

Write the function `wallTile(n, k, left, right)` (in Python and C: `wall_tile`).
