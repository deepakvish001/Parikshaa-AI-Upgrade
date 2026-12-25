A toy maker in Channapatna sells a puzzle with `n` rings on a wire, numbered `1` to `n`. Each ring is on (`1`) or off (`0`). In one move you change one ring, on to off or off to on:

- ring `1` can be changed at any time;
- ring `i` with `i ≥ 2` can be changed only when ring `i - 1` is on and all the rings `1, 2, ..., i - 2` are off.

A customer brings the puzzle back in the state `state`. He also has a note with the state he wants, but some of its letters are wiped out. The note `note` has `0`, `1` or `?` for every ring, and `?` means that the ring may be on or off. A state **fits** the note if it agrees with every letter that is not wiped.

The toy maker does not know which fitting state is meant. So for every fitting state he writes one guide sheet: a shortest list of moves that goes from `state` to that fitting state. If `state` itself fits, its sheet has 0 moves.

**Find the total number of moves on all the sheets**, modulo `10^9 + 7`. Every state can be reached from every other state.

Write the function `totalMoves(state, note)` (in Python and C: `total_moves`) that returns this total for one puzzle.
