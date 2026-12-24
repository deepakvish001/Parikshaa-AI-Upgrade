The water works store has `n` pipe pieces. Plumbers come one at a time, and each needs one length `L`.

The storekeeper picks **the shortest piece that is at least `L` long**, cuts off exactly `L` for the plumber, and puts the leftover (if its length is more than `0`) back in the store. Later plumbers may get that leftover. If no piece is long enough, the plumber goes away and the store stays as it is.

**For every plumber, give the length of the piece that was picked, before cutting, or `-1` if there was none.**

Write the function `givePieces(pieces, needs)` (in Python and C: `give_pieces`) that returns these answers in order.
