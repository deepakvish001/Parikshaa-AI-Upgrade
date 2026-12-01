Points lie on 1 line through P when their directions from P are the same. A direction is the step (dx, dy). But (1, 2), (2, 4) and (-3, -6) all point along 1 line. To make 1 key, **divide by g = gcd(|dx|, |dy|)**: all of them become (1, 2) or (-1, -2).

**Ray or line?** For a ray, like a tower that looks out in 1 direction, (1, 2) and (-1, -2) are different, so keep the sign. For a line, they are the same, so fix the sign: if dx < 0, or dx = 0 and dy < 0, flip both.

| (dx, dy) | g | divided (ray key) | line key (sign fixed) |
|---|---|---|---|
| (2, 4) | 2 | (1, 2) | (1, 2) |
| (-2, -4) | 2 | (-1, -2) | (1, 2) |
| (-2, 4) | 2 | (-1, 2) | (1, -2) |
| (0, -7) | 7 | (0, -1) | (0, 1) |
| (6, 0) | 6 | (1, 0) | (1, 0) |

gcd(0, 7) = 7, so a vertical step becomes (0, 1) or (0, -1) and needs no special case. The step (0, 0) never appears, because the 2 points are different. If points can repeat, handle the copies before you divide.

**Why not the slope dy/dx as a double?** A vertical line divides by 0. 2 different slopes with big values can round to 1 double, and 1 slope computed 2 ways can differ in the last bit. Integers are exact.

After the division, pack (dx, dy) into 1 64-bit key with an offset, as in section 4. Worked example 4 does this for wires on a wall.

**Cost:** gcd takes O(log C) steps for values up to C, so grouping n directions takes O(n log C).

**C++:** use `std::gcd` from `<numeric>` (C++17), and never name your own function `gcd`. **Java:** write a short loop, `while (b != 0) { long t = a % b; a = b; b = t; }`.

> **Note:** Take the absolute values before the gcd. `std::gcd` always returns a value of at least 0, but a hand-written loop on negative inputs can return a negative g, and the division then flips the sign by surprise.
