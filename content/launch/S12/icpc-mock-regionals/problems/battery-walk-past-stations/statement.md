A line has `n` stations. A carrier robot has a battery that can hold at most `C` units. Station `i` has a value `a_i`: passing it changes the charge by `a_i` (a charging point if positive, heavy work if negative).

At each station the new charge is `min(charge + a_i, C)`. If this is below `0`, the robot **stops at that station**. A charge of exactly `0` is fine.

Handle `q` events:
- `1 i v`: the value of station `i` becomes `v`;
- `2 l r x`: a robot with charge `x` passes the stations `l, l+1, …, r` in this order. **If it passes them all, report its final charge. Otherwise report `-s`, where `s` is the station where it stops.**

Each robot is a new one: a walk does not change any station. Write the function `walkStations` (in Python and C: `walk_stations`) that returns the answers of the events of type `2`.
