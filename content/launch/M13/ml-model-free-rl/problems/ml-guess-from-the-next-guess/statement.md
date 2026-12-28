A delivery robot keeps, for each place in a colony, a guess of the **minutes left** until the parcel is handed over. It does not wait for the end of a trip to learn. After every single move it corrects one guess.

A move is `(s, r, z)`: the robot left place $s$, needed $r$ minutes, and is now at place $z$. If $z$ is `-1`, the parcel was handed over: the trip is finished and nothing is left. The next move then belongs to a new trip.

With the guesses $V$ as they are **at that moment**, the surprise of the move is

$$d = r + \gamma \, V[z] - V[s]$$

where $V[z]$ is taken as 0 at the end of a trip, and $\gamma$ is the weight of the minutes that come later. Then only the guess of $s$ changes, by a part $\alpha$ of the surprise:

$$V[s] \leftarrow V[s] + \alpha \, d$$

**Write `learn_minutes(start, moves, alpha, gamma)`.** `start` is a 1-D array of whole numbers (integer dtype) with the first guesses, `moves` an integer array of shape `(n, 3)` in the order the moves happened. Return the guesses after the last move, and the average of $|d|$ over all moves. Do not change the inputs.
