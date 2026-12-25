It is a festival night. You stand at the temple door, at the point `(0, 0)`, and look over the courtyard. There are `n` lamps (diyas). Lamp `i` stands at `(x[i], y[i])` and has height `h[i]`.

A lamp is **hidden** if some other lamp stands exactly on the straight line between the door and it, and that nearer lamp is at least as tall. A lamp that is not hidden can be seen. You can turn and look in every direction.

**Count the lamps that can be seen.** A lamp in the opposite direction never hides anything. Lamps of almost the same direction, but not exactly the same, do not hide each other.

Write the function `countSeen(x, y, h)` (in Python and C: `count_seen`) that returns this count.
