The hostel has a round water tank. Its wall is split into `n` panels, numbered `1` to `n` around the tank, so panel `n` touches panel `1`. Panel `i` needs exactly `h_i` coats of paint.

In one **stroke** the painter picks panels that lie next to each other around the tank and gives each of them one coat. A stroke may pass from panel `n` to panel `1`. It may also go all the way round, which gives every panel one coat. No panel gets two coats in one stroke.

**Find the smallest number of strokes that gives every panel exactly its number of coats.**

Write the function `minStrokes(n, h)` (in Python and C: `min_strokes`) that returns this number.
