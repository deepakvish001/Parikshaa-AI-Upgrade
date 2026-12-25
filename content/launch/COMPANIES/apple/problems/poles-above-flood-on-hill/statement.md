A road goes over a small hill and has `n` light poles. The heights of their lamps, from one end to the other, **strictly rise up to one highest pole and then strictly fall**. The highest pole can also be the first or the last one.

The flood office asks `q` questions. In each question the water stands at level `w`. A pole is **dry** if its lamp is **strictly higher** than `w`. The dry poles always stand next to each other.

**For every level, find the positions of the first and the last dry pole.** Positions start from `1`. If no pole is dry, the answer is `0 0`.

Write the function `dryPoles(heights, levels)` (in Python: `dry_poles`) that returns one pair for every level.
