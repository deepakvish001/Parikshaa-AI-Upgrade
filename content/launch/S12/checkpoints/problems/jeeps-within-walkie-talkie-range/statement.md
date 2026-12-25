On polling day two observers drive on open ground, each in a jeep with a walkie-talkie. At time `0` each jeep is at its starting point. Its route is a list of legs: in a leg `(t, vx, vy)` it moves for `t` seconds with velocity `(vx, vy)`. When its legs are over, a jeep stands still. The two jeeps change legs at their own times.

The observers can talk while the straight-line distance between the jeeps is at most `D`.

**Find the total time during which they can talk, from time `0` until the later route ends.**

Write the function `talkTime(D, first, second)` (in Python and C: `talk_time`), where each jeep is its start and its legs.
