**Find the total number of fewest moves from `state` to every state that fits `note`, modulo `10^9 + 7`.** A puzzle has `n` rings, numbered `1` to `n`, each on (`1`) or off (`0`). One move changes one ring:

- ring `1` can be changed at any time;
- ring `i` with `i ≥ 2` can be changed only when ring `i - 1` is on and rings `1, 2, ..., i - 2` are all off.

The note `note` has `0`, `1` or `?` for every ring, and `?` means on or off. A state **fits** if it agrees with every letter that is not `?`.

Each fitting state counts the shortest list of moves from `state` to it (0 moves if `state` itself fits). Every state can be reached from every other.

Write `totalMoves(state, note)` (in Python and C: `total_moves`) that returns this total for one puzzle.
