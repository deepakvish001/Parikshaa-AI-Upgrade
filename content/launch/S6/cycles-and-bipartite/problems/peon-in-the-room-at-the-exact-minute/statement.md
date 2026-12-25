A school has `n` rooms joined by `m` two-way corridors. At minute `0` the peon is in the staff room, room `1`. In **every** minute he must walk along one corridor to the next room. He may use a corridor again and may turn back.

There are `q` bells. Bell `i` is a pair `r`, `t`: **can the peon be in room `r` exactly at minute `t`?** Each bell is asked on its own, from minute 0.

Write the function `canBeThere(n, corridors, bells)` (in Python and C: `can_be_there`) that returns a string with one letter per bell, `Y` or `N`, in order.
