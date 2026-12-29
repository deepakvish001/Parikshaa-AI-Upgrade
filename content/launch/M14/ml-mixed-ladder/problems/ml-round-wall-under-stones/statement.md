Find a circle among scattered stones: try given triples, keep the best supported circle, then refit it.

**Write `find_wall(stones, triples, slack, widest)`.** `stones` `(n, 2)`, `triples` `(m, 3)` with stone numbers from 0; both whole numbers (centimetres).

For each triple take the circle through its stones, centre $(a, b)$, radius $r$.

- Stones on one straight line, or two at the same place: no circle, skip.
- Skip radius above `widest`.
- A stone at distance $d$ from the centre **supports** it when $|d - r| \le$ `slack`.

The best circle has the most supporters (tie: the triple that comes first). Forget its triple and fit a new circle to **all its supporters** $(x_j, y_j)$, the $a$, $b$, $r$ minimising

$$\sum_j \left((x_j - a)^2 + (y_j - b)^2 - r^2\right)^2$$

**Return $a$, $b$, $r$ of the new circle and the supporter count of the best circle.** If all triples are skipped, return `0, 0, 0, 0`.

Coordinates can be a million centimetres from the origin; the answer must still be exact to `0.000002`, absolute or relative.
