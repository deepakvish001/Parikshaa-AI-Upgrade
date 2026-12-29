Label every stall as core, border or noise, and count how many hear news spreading from one stall.

The **neighbours** of a stall are all stalls at straight-line distance **at most** `eps`, itself included. Two stalls can be at the same place.

- `C` (crowded): at least `need` neighbours, itself counted;
- `B` (border): not crowded, but at least one neighbour is;
- `N` (noise): neither.

News goes in one step from a **crowded** stall to all its neighbours. A stall that is not crowded can hear it but does not pass it on. It starts at stall `start` (from 0).

**Write `read_stalls(points, eps, need, start)`.** `points` is an integer array of shape `(n, 2)`. **Return the string of `n` letters** in stall order, **and the number of stalls that hear the news** in the end, the start counted. If the start stall is not crowded, the news never leaves it, and this number is 0. Do not change the inputs.
