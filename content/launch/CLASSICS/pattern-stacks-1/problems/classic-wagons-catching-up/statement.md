Find when each wagon on a straight line first reaches the one ahead. There are `n` wagons. Wagon `i` starts at position `pos[i]` metres and rolls forward at `speed[i]` metres per second. Positions are given from the back of the line to the front, so wagon `i + 1` starts ahead of wagon `i`.

Treat each wagon as a point. When a wagon reaches the wagon ahead, the two **couple** and roll on together at the speed of the wagon ahead. A coupled group behaves the same way: it takes the speed of the group it reaches. Nothing can overtake, and nothing else changes a speed.

**For every wagon, find the time in seconds when it first reaches the wagon just ahead of it, or `-1` if it never does.**

Write the function `couplingTimes(pos, speed)` (in Python and C: `coupling_times`) that returns these `n` times.
