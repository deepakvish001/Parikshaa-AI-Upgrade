A rescue team released a nilgai at the point `(0, 0)` and fitted it with a tracking collar. The animal has a daily habit, written as a string `s` of the letters `N`, `S`, `E` and `W`. Every minute it moves one step: `N` adds 1 to `y`, `S` takes 1 from `y`, `E` adds 1 to `x` and `W` takes 1 from `x`. It reads `s` from left to right, one letter per minute, and when `s` ends it starts again from the first letter. It does this forever.

The collar raises an alarm when the animal's distance `|x| + |y|` from the release point is **at least** `d`.

**Find the first minute after which the alarm is raised.** The first step is minute 1. If the alarm is never raised, the answer is `-1`.

Write the function `firstFarMinute(d, s)` (in Python and C: `first_far_minute`).
