`n` couriers wait in a narrow lane, which is a number line. Courier `i` stands at `pos[i]`, and the couriers are listed from left to right. Two may stand at the same point. Courier `i` can move left or right at up to `speed[i]` metres per second.

Before loading, neighbours must be far enough apart: courier `i + 1` must stand at least `gap` metres to the right of courier `i`. The lane is too narrow to pass, so their order stays the same. All couriers move at the same time, and the lane has no ends.

**Find the smallest time, in seconds, after which the gaps can be correct.**

Write the function `spreadTime(pos, speed, gap)` (in Python and C: `spread_time`) that returns it.
