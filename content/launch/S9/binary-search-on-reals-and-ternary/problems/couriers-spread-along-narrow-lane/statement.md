**Find the smallest time, in seconds, after which the gaps can be correct.**

- `n` couriers stand on a number line. Courier `i` is at `pos[i]`, listed from left to right. Two may stand at the same point.
- Courier `i` can move left or right at up to `speed[i]` metres per second.
- At the end, courier `i + 1` must stand at least `gap` metres to the right of courier `i`.
- They cannot pass each other, so their order stays the same.
- All couriers move at the same time, and the line has no ends.

Write the function `spreadTime(pos, speed, gap)` (in Python and C: `spread_time`) that returns it.
