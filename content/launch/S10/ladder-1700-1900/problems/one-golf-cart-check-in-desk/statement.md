An airport has one check-in desk. `n` passengers are waiting, and the desk serves them one at a time, in **any order you choose**, starting at minute `0`. Passenger `i` needs `a_i` minutes at the desk and then `b_i` minutes to walk to the gate. Walking happens side by side: nobody waits for anybody after leaving the desk.

There is one golf cart. **At most one passenger** of your choice gets a ride, and for that passenger the walk takes `0` minutes.

**Find the smallest possible minute at which the last passenger reaches the gate.**

Write the function `lastArrival(n, a, b)` (in Python and C: `last_arrival`) that returns this minute.
