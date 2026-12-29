For every request, give the length of the pipe piece that gets cut.

The store has `n` pipe pieces. Requests come one at a time, and each needs a length `L`.

- Pick **the shortest piece that is at least `L` long**.
- Cut off exactly `L`, and put the leftover back if its length is more than `0`. Later requests may use it.
- If no piece is long enough, nothing changes.

**For every request, return the length of the picked piece before cutting, or `-1` if there was none.**

Write the function `givePieces(pieces, needs)` (in Python and C: `give_pieces`) that returns these answers in order.
