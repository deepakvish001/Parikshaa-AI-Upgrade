For each water level, find the first and last pole whose lamp is above it. `n` light poles stand on a road, and their lamp heights **strictly rise up to one highest pole and then strictly fall**. The highest can also be the first or the last one.

There are `q` questions, each with a water level `w`. A pole is **dry** if its lamp is **strictly higher** than `w`. The dry poles always stand next to each other.

**For every level, find the positions of the first and the last dry pole.** Positions start from `1`. If no pole is dry, the answer is `0 0`.

Write the function `dryPoles(heights, levels)` (in Python: `dry_poles`) that returns one pair for every level.
