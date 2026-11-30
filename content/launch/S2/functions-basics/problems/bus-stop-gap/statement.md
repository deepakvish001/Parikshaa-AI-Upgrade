A very long highway runs east and west through a puzzle state. The bus depot is at km marker `0`. Stops to the east have positive markers, like `12`. Stops to the west have **negative** markers, like `-4`, which means `4` km west of the depot.

Pooja checks tickets on the highway buses. The fare depends on how far a passenger travels, so for every ticket she needs the distance between two stops.

You get `t` tickets. Each ticket has the markers `x` and `y` of two stops. **For each ticket, print the distance between the two stops in km.**

Write a function `absDiff(x, y)` that returns the distance between `x` and `y`. Write the `if` yourself: do not use the library `abs`. The distance is **never negative**, and if both stops have the same marker, it is `0`.

Each marker is between `-2·10^9` and `2·10^9`, so it fits in a 32-bit `int`. But the two stops can be up to `4·10^9` km apart, which does not fit in a 32-bit `int`. Use `long long` in C++ and C, and `long` in Java.
