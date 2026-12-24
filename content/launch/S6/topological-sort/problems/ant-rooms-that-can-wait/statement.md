An ant colony digs `n` rooms. Room `i` takes `t_i` hours. A rule `u v` means: room `v` can start only after room `u` is finished. Any number of rooms can be dug together, and the rules have no circle. Call `T` the earliest hour at which everything can be finished.

The queen wants to know how lazy each team may be. **For every room, find by how many hours its start can be later than its earliest possible start, while the whole nest is still finished by hour `T`.** Each room is judged on its own: all other rooms start as early as they can after that delay.

Write the function `spareHours(t, rules)` (in Python and C: `spare_hours`) that returns one number for each room.
