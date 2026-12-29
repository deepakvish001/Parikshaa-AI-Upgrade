Stops on a straight highway have km markers. Markers east of the depot are positive, like `12`,, and markers west of it are **negative**: `-4` means `4` km west of marker `0`. You get `t` tickets, each with the markers `x` and `y` of two stops. **For each ticket, print the distance between the two stops in km.**

Write a function `absDiff(x, y)` that returns the distance between `x` and `y`. Write the `if` yourself: do not use the library `abs`. The distance is **never negative**, and if both stops have the same marker, it is `0`.

Each marker is between `-2·10^9` and `2·10^9`, so it fits in a 32-bit `int`. But the two stops can be up to `4·10^9` km apart, which does not fit in a 32-bit `int`. Use `long long` in C++ and C, and `long` in Java.
