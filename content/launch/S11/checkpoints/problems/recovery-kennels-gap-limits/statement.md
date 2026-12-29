Find the smallest total cost of moving `n` kennels to new positions.

- The kennels are numbered `1` to `n`. Kennel `i` is now at position `x_i`.
- For every `i` from `1` to `n - 1`, the new positions must satisfy `lo_i ≤ y_{i+1} - y_i ≤ hi_i`, where `y_i` is the new position of kennel `i`. So kennel `i + 1` is right of kennel `i` or at the same mark, by these limits.
- New positions are integers and may be anywhere on the line, even negative.
- Moving kennel `i` costs `|y_i - x_i|`.

Write the function `minShift(x, lo, hi)` (in Python and C: `min_shift`). **Return the smallest total cost.**
