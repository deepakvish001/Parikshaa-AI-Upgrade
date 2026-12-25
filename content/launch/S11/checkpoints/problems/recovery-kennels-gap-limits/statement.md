In the recovery ward of an animal hospital, `n` kennels stand along one long wall, numbered `1` to `n`. Kennel `i` is now at position `x_i`.

The head vet wants new positions. For every `i` from `1` to `n - 1`, kennel `i + 1` must end up to the right of kennel `i` (or at the same mark) by at least `lo_i` and at most `hi_i`. So `lo_i ≤ y_{i+1} - y_i ≤ hi_i`, where `y_i` is the new position of kennel `i`. New positions are integers, and they may be anywhere on the line, even negative.

Moving kennel `i` costs `|y_i - x_i|`.

**Find the smallest total cost.**

Write the function `minShift(x, lo, hi)` (in Python and C: `min_shift`).
