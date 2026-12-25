A radio array has `n` dishes joined as a tree. Dish `1` is the root, and every other dish `i` has one cable to dish `parent[i]`.

Each cable has an effect `w`: a signal that passes through it has its strength changed by `w` (negative is a loss, positive is a boost). The receivers cannot hold more than `C`: **if the strength becomes larger than `C`, it is cut to `C` at once**. **If the strength becomes less than `0`, the signal is lost** and cannot come back. Strength exactly `0` still travels.

You must handle `q` requests, in order:

- `1 i w`: the cable above dish `i` now has effect `w`;
- `2 u v s`: a signal of strength `s` leaves dish `u` and follows the tree path to dish `v`.

**For every request of type 2, give the strength on arrival, or `-1` if the signal is lost.**

Write the function `sendSignals(n, C, parent, w, queries)` (in Python: `send_signals`) that returns these answers in order.
