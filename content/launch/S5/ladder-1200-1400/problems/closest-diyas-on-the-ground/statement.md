On Diwali night, the courtyard of the Ganga Ram school hostel in Varanasi is full of diyas. The warden marks the courtyard with a grid and writes down where every diya stands: diya `i` is at the point `(x, y)`, in centimetres. Two diyas can even stand at the same spot.

Diyas that stand too close can set each other's flames leaping. Before the lighting, the warden wants to know how close the two closest diyas are.

**Print the smallest squared distance between two different diyas: the smallest value of `(x1 − x2)² + (y1 − y2)²` over all pairs.**

The squared distance is a whole number, so print it exactly; do not take a square root. If two diyas share a spot, the answer is `0`.

For example, among `(5, 1)`, `(6, 3)` and `(0, 0)`, the closest pair is `(5, 1)` and `(6, 3)`, with squared distance `1² + 2² = 5`.

Write a function `closestPair(pts)` (in Python and C: `closest_pair`). There can be 40000 diyas, so checking every pair, about 800 million of them, is too slow. Coordinates go up to `10^6` in size, so a difference can be `2 · 10^6` and its square `4 · 10^12`: use 64-bit integers for squares (`long long` in C++ and C, `long` in Java).
