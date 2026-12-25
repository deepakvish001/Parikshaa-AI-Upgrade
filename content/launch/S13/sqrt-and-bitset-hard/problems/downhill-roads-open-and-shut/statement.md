A hill town has `n` crossings, numbered from the top of the hill to the bottom. There are `m` one-way roads, and every road goes downhill: road `i` leads from crossing `a_i` to crossing `b_i` with `a_i < b_i`. Two roads may join the same two crossings.

At the start of the day all roads are open. The traffic desk then gets `q` calls, one after another:

- `1 e`: road `e` changes. If it was open, it is shut now. If it was shut, it is open now.
- `2 u v`: a driver at crossing `u` asks whether he can drive to crossing `v` right now, using only roads that are open at this moment.

**Answer every driver.** A driver who is already at `v` (so `u = v`) always gets `YES`.

Write the function `canDrive(n, roads, calls)` (in Python and C: `can_drive`) that returns the answers in order.
