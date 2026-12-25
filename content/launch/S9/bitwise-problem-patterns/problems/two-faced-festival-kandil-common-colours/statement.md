Ravi hangs `n` paper lanterns on his street. Lantern `i` has two sides: the front has the colour code `f[i]` and the back has the colour code `b[i]`. For every lantern, he chooses which one side faces the street.

The **glow** of the street is the bitwise AND of the `n` codes that face the street. A larger glow is better. Turning a lantern to its back takes Ravi some work, so among all choices with the largest glow he wants to **turn as few lanterns as possible**.

**Find the largest glow and the smallest number of lanterns that must show the back to get it.** A lantern whose two codes are equal never needs turning.

Write the function `bestGlow(n, f, b)` (in Python and C: `best_glow`) that returns the glow and the number of turned lanterns.
