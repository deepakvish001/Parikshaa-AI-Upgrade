Tea stalls stand on a town map. Some corners are crowded, some stalls stand alone.

The **neighbours** of a stall are all stalls at a straight-line distance of **at most** `eps` from it. A stall is its own neighbour too. Two stalls can stand on the same place.

Every stall gets one letter:

- `C` (crowded): it has at least `need` neighbours, itself counted
- `B` (border): it is not crowded, but at least one of its neighbours is
- `N` (noise): neither of the two

News spreads through the town. In one step it goes from a **crowded** stall to all its neighbours. A stall that is not crowded can hear the news but does not pass it on. The news starts at stall `start` (counted from 0).

**Write `read_stalls(points, eps, need, start)`.** `points` is an integer array of shape `(n, 2)`. Return the string of `n` letters in the order of the stalls, and the number of stalls that hear the news in the end. The starting stall is counted. If the starting stall is not crowded, the news never leaves it, and this number is 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
