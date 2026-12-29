Count the lamps that can be seen from the point `(0, 0)`.

There are `n` lamps. Lamp `i` stands at `(x[i], y[i])` and has height `h[i]`.

A lamp is **hidden** if another lamp stands exactly on the straight line between `(0, 0)` and it, and that nearer lamp is at least as tall. Every other lamp is seen. You can look in every direction.

A lamp in the opposite direction never hides anything. Lamps in almost the same direction, but not exactly the same, do not hide each other.

**Return the number of lamps seen.**

Write the function `countSeen(x, y, h)` (in Python and C: `count_seen`).
