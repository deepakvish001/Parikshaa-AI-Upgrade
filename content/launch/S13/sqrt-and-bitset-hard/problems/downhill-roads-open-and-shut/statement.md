**Answer every driver: can they drive from `u` to `v` now using open roads?** `n` crossings are numbered from top to bottom of a hill. There are `m` one-way roads; road `i` goes from `a_i` to `b_i` with `a_i < b_i`. Two roads may join the same crossings. All start open.

`q` calls:

- `1 e`: road `e` switches between open and shut.
- `2 u v`: the question, about this moment.

If `u = v` the answer is always `YES`.

Write `canDrive(n, roads, calls)` (in Python and C: `can_drive`) that returns the answers in order.
