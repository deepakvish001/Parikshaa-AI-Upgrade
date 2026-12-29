**Find the largest glow and the smallest number of lanterns that must show the back to get it.**

- There are `n` lanterns. Lantern `i` has the colour code `f[i]` on the front and `b[i]` on the back.
- For every lantern, one side is chosen to face the street.
- The **glow** of the street is the bitwise AND of the `n` codes that face it. A larger glow is better.
- Among all choices with the largest glow, turn as few lanterns to the back as possible.
- A lantern whose two codes are equal never needs turning.

Write the function `bestGlow(n, f, b)` (in Python and C: `best_glow`) that returns the glow and the number of turned lanterns.
