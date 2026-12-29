**For every plumber message, give the pipe he fixes, or `0` if no pipe is leaking.**

There are `q` messages. Message `i` is a pair `p[i]`, `s[i]`.

- If `p[i] > 0`, pipe `p[i]` is reported leaking with severity `s[i]`. This **replaces** any earlier report of that pipe, even if the new severity is lower.
- If `p[i] = 0` (then `s[i] = 0`), the plumber fixes the leaking pipe with the highest current severity. On a tie, the smaller pipe number.
- A fixed pipe stops leaking until a new report comes.

Write `fixOrder(p, s)` (in Python and C: `fix_order`) that returns these numbers in order.
