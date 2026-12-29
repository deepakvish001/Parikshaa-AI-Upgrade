Players wait in a line: the one at the front plays one turn and goes to the back. Process `q` commands:

- `J x`: player `x` joins at the back (not in the line now);
- `L x`: player `x` leaves from wherever they stand (in the line now);
- `T`: the front player plays and goes to the back. Print their number, or `EMPTY`;
- `N`: print whose turn is next, or `EMPTY`.

**Print the answer to every `T` and `N`.**

A leave must not search the line. Write four functions: `joinPlayer(x)`, `leavePlayer(x)`, `takeTurn()` and `nextPlayer()` (in Python and C: `join_player`, `leave_player`, `take_turn` and `next_player`). The last two return `-1` when the line is empty. Every command must be `O(1)` on average over the whole run.
