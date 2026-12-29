A wheel has `K` slots in a circle, numbered clockwise, but `K` is unknown; two coins may share a slot. There are `n` coins and `q` lines:

- `1 a b d`: moving `d` steps clockwise from the slot of coin `a` reaches the slot of coin `b`. The steps may go round many times.
- `2 a b`: how many steps lead from coin `a` to coin `b`?

Every note is true. Use only the lines read so far.

**After each note, print the largest `K` that fits all notes, or `0` if there is no largest one. For each question, print the steps, or `?` if the notes do not link the two coins.**

Coins are linked if a chain of notes joins them. With no largest `K`, the chain gives one plain number of steps (a step against the chain counts as minus); print it, even if negative. Otherwise take the largest `K` and print the clockwise steps from `0` to `K - 1`.

Write the function `wheelLog(n, lines)` (in Python and C: `wheel_log`) that returns the output lines as text.
