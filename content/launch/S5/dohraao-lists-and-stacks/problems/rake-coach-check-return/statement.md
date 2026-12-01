At the Bhusawal yard, a rake of `n` coaches stands behind its engine. At the start the coaches are numbered `1, 2, …, n` from the engine end: coach `1` is coupled to the engine and coach `n` is the last one.

Before the rake leaves, the carriage staff check some coaches in the **pit line**. The pit line is a short **dead-end** track: a coach goes in, and the only coach that can come out is the one that went in **last** and is still there.

You get `q` commands, one per line:

- `D x`: coach `x` is uncoupled from the rake and sent into the pit line. The coaches in front of it and behind it are coupled to each other, so the rake closes up. Coach `x` is in the rake now.
- `R`: the check of the coach at the open end of the pit line is done, and it comes back **to its old place**: right behind the coach that was in front of it when it left, and right in front of the coach that was behind it. (At that moment those two coaches are next to each other again.) If the pit line is empty, nothing happens.
- `Q x`: the guard asks about coach `x`, which is in the rake now. **Print the number of the coach just in front of it and the number of the coach just behind it**, with `0` for "none" (the engine is in front, or `x` is the last coach).

For example, with `n = 5`: after `D 2` and `D 4` the rake is `1 3 5`, so `Q 3` prints `1 5`. Then `R` brings back coach 4, the last one sent, between 3 and 5: the rake is `1 3 4 5`, and `Q 5` prints `4 0`.

Write three functions: `detachCoach(x)`, `putBack()` and `neighbours(x)` (in Python and C: `detach_coach`, `put_back`, `neighbours`). The rake can have 200000 coaches and there can be 60000 commands, so a plain array that you search and shift on every command is too slow: make every function `O(1)`.
