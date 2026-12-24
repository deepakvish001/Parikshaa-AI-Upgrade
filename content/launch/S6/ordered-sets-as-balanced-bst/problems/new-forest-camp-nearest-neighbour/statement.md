A forest trail is one long line, and every point on it is named by its distance in metres from the gate. The forest department sets up `n` camps on the trail, one after another. No two camps are at the same point.

On the day a camp is set up, its guard wants to know whom to call for help. **For each camp, in the order of setting up, give the distance from it to the nearest camp that was set up before it.** For the very first camp there is no earlier camp, so give `-1`.

Write the function `nearestCamps(spots)` (in Python and C: `nearest_camps`) that returns the `n` distances.
