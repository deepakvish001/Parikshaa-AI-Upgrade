**Find the smallest number of strokes that gives every panel exactly its number of coats.** Write the function `minStrokes(n, h)` (in Python and C: `min_strokes`) that returns this number.

A round tank's wall has `n` panels numbered `1` to `n` around it, so panel `n` touches panel `1`. Panel `i` needs exactly `h_i` coats. In one **stroke** the painter picks panels next to each other around the tank and gives each one coat. A stroke may pass from panel `n` to panel `1`, or go all the way round, coating every panel once. No panel gets two coats in one stroke.
