In the common room of a hostel in Prayagraj, the carrom board is never free. The players waiting for a turn stand in a circle-like line: the player at the front plays one turn and then goes to the back. Players also come and go all evening. Someone leaves for dinner from the middle of the line, and later comes back and joins at the back like a new player.

Players have numbers. There are `q` commands, one per line:

- `J x`: player `x` joins at the back of the line (`x` is not in the line now).
- `L x`: player `x` leaves the line, from wherever they stand (`x` is in the line now).
- `T`: the player at the front plays one turn and goes to the back. Print their number, or `EMPTY` if the line is empty.
- `N`: print the number of the player whose turn is next, or `EMPTY` if the line is empty.

**Run the commands in order and print the answer to every `T` and `N`.**

There can be many players and many leaves, so a leave must not search the line. Write four functions: `joinPlayer(x)`, `leavePlayer(x)`, `takeTurn()` and `nextPlayer()` (in Python and C: `join_player`, `leave_player`, `take_turn` and `next_player`). `takeTurn()` and `nextPlayer()` return `-1` when the line is empty. Every command must be `O(1)` on average over the whole run.
