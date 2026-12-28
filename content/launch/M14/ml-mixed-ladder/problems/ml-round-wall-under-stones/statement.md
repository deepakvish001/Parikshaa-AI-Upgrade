A village once had a round wall. Today a survey has the places of `n` stones, whole numbers in centimetres on the district map. Some stones still stand on the wall, others were thrown anywhere. Find the wall.

`m` triples of stones are given. For each triple take the circle through its three stones, with centre $(a, b)$ and radius $r$.

- A triple whose stones lie on one straight line, or with two stones at the same place, has no circle: skip it.
- Skip a circle with radius above `widest`.
- A stone at distance $d$ from the centre **supports** the circle when $|d - r| \le$ `slack`.

The best circle is the one with the most supporters; if several have the most, take the one whose triple comes first. Now forget its triple and fit a new circle to **all its supporters** $(x_j, y_j)$: the $a$, $b$, $r$ that make this sum smallest.

$$\sum_j \left((x_j - a)^2 + (y_j - b)^2 - r^2\right)^2$$

**Write `find_wall(stones, triples, slack, widest)`.** `stones` has shape `(n, 2)`, `triples` shape `(m, 3)` with stone numbers from 0; both hold whole numbers. Return $a$, $b$, $r$ of the new circle and the number of supporters of the best circle. If every triple is skipped, return `0, 0, 0, 0`.

Map places can be a million centimetres from the origin, and the answer still has to be exact to `0.000001`, absolute or relative.
