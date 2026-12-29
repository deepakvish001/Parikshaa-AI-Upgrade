For every room, find how many hours its start can be delayed without making the whole nest finish later.

- There are `n` rooms. Room `i` takes `t_i` hours.
- A rule `u v` means: room `v` can start only after room `u` is finished.
- Any number of rooms can be dug together. The rules have no circle.
- `T` is the earliest hour at which everything can be finished.

**For every room, give how many hours later than its earliest possible start it can begin, while the nest still finishes by hour `T`.** Each room is judged on its own: all other rooms start as early as they can after that delay.

Write the function `spareHours(t, rules)` (in Python and C: `spare_hours`) that returns one number for each room.
