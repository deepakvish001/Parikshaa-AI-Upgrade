Learn the minutes left from each place with TD(0), updating one guess after every move.

**Write `learn_minutes(start, moves, alpha, gamma)`.** `start` is a 1-D integer array of first guesses. `moves` is an integer array `(n, 3)` in the order they happened. A move `(s, r, z)`: left place $s$, needed $r$ minutes, now at $z$. `z` = `-1` means the trip finished; the next move is a new trip.

With the guesses $V$ **at that moment**:

$$d = r + \gamma \, V[z] - V[s]$$

$V[z]$ is 0 at the end of a trip. Then only the guess of $s$ changes:

$$V[s] \leftarrow V[s] + \alpha \, d$$

**Return the guesses after the last move, and the average of $|d|$ over all moves.** Do not change the inputs.
