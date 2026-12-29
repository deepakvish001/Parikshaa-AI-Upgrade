For each of `q` bells `r`, `t`, say **whether the peon can be in room `r` exactly at minute `t`.**

- There are `n` rooms joined by `m` two-way corridors.
- At minute `0` the peon is in room `1`, the staff room.
- In **every** minute he must walk along one corridor to the next room. He may use a corridor again and may turn back.
- Each bell is asked on its own, from minute 0.

Write `canBeThere(n, corridors, bells)` (in Python and C: `can_be_there`) that returns a string with one letter per bell, `Y` or `N`, in order.
