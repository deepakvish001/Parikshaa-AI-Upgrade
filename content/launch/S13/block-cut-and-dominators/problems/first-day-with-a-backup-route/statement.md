**For each pair `a`, `b`, find the first day at the end of which the two stations have a backup route.** If they still have none after day `m`, the answer is `-1`.

- There are `n` stations and no track at first. On day `i`, for `i = 1, 2, ..., m`, one two-way track opens between `u_i` and `v_i`. No track is ever closed.
- Two stations `a` and `b` have a **backup route** when there are two different routes between them that share no station other than `a` and `b` themselves.
- A route never visits a station twice. A direct track between `a` and `b` is also a route.

There are `q` questions. Write the function `firstBackupDays(n, tracks, asks)` (in Python and C: `first_backup_days`) that returns the answers in the order of the questions.
