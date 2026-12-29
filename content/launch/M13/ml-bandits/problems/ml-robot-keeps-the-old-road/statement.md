A robot learns which of `k` roads earns most points. It chose well at first, but after digging made its favourite road slow, it kept going back there, although it had tried a clearly better road.

**Find the bug and repair `drive(points, coins, spare, eps, alpha)`.** `points` has one row per trip and one column per road; only the points of the road taken are seen. All estimates start at 0.

On trip `t`:

- If `coins[t] < eps`, try the road `spare[t]`. Else take the road with the largest estimate. Estimates within `1e-9` of the largest are equal; the lowest road number wins. The ready function `first_best` does this.
- After **every** trip, move the estimate of the road taken towards the points `x` just earned:

$$Q \leftarrow Q + s \cdot (x - Q)$$

- The share `s` is $1/N$ while that is at least `alpha`, where $N$ counts trips on this road, this one included. After that `s` stays at `alpha`.

**Return the list of roads taken and the sum of the points earned.** Do not change the inputs.
