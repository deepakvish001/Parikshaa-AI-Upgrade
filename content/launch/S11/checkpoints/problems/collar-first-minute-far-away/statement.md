Find the first minute after which an animal is at distance at least `d` from its start.

- The animal starts at `(0, 0)` and moves one step every minute, following a string `s` of the letters `N`, `S`, `E`, `W`.
- `N` adds 1 to `y`, `S` takes 1 from `y`, `E` adds 1 to `x` and `W` takes 1 from `x`.
- It reads `s` from left to right, one letter per minute. When `s` ends it starts again from the first letter, forever.

The collar raises an alarm when the distance `|x| + |y|` from the start is **at least** `d`. The first step is minute 1.

Write the function `firstFarMinute(d, s)` (in Python and C: `first_far_minute`). **Return the first minute of the alarm, or `-1` if it is never raised.**
