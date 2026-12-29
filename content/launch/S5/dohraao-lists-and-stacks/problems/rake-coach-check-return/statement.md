Take coaches out of a train, put them back in last-out first-in order, and report a coach's neighbours.

Coaches are `1, 2, …, n` from the engine end. The pit line is a **dead-end** track: only the coach that went in **last** can come out. There are `q` commands:

- `D x`: coach `x`, now in the rake, goes into the pit line; the rake closes up.
- `R`: the coach at the open end of the pit line comes back **to its old place**, between the coaches that were in front of and behind it. If the pit line is empty, nothing happens.
- `Q x`: for coach `x` in the rake, **print the coach just in front and the coach just behind**, with `0` for none.

For example, `n = 5`: after `D 2` and `D 4` the rake is `1 3 5`, so `Q 3` prints `1 5`. Then `R` brings back coach 4, the last one sent: `1 3 4 5`, and `Q 5` prints `4 0`.

Write `detachCoach(x)`, `putBack()` and `neighbours(x)` (in Python and C: `detach_coach`, `put_back`, `neighbours`). With 200000 coaches and 60000 commands, make every function `O(1)`.
