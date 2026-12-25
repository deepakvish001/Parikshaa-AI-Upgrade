A coin museum shows its coins on a round wheel. The wheel has `K` slots in a circle, numbered clockwise, and two coins may share a slot. The brass plate that said what `K` is has been lost. There are `n` coins, and you read `q` lines from the old guide book:

- `1 a b d` is a note: if you start at the slot of coin `a` and move `d` steps clockwise, you reach the slot of coin `b`. The steps may go round the wheel many times.
- `2 a b` is a question: how many steps lead from coin `a` to coin `b`?

Every note is true. Use only the lines read so far.

**After each note, print the largest `K` that fits all notes, or `0` if there is no largest one. For each question, print the steps, or `?` if the notes do not link the two coins.**

Two coins are linked if a chain of notes joins them. When there is no largest `K`, the chain gives one plain number of steps (a step against the chain counts as minus); print that number, which may be negative. Otherwise take the largest `K` and print the clockwise steps from `0` to `K - 1`.

Write the function `wheelLog(n, lines)` (in Python and C: `wheel_log`) that returns the output lines as text.
