**Find the total time during which two jeeps are at most `D` apart in a straight line, from time `0` until the later route ends.**

- At time `0` each jeep is at its starting point.
- Its route is a list of legs. In a leg `(t, vx, vy)` it moves for `t` seconds with velocity `(vx, vy)`.
- When its legs are over, a jeep stands still.
- The two jeeps change legs at their own times.

Write the function `talkTime(D, first, second)` (in Python and C: `talk_time`), where each jeep is its start and its legs.
