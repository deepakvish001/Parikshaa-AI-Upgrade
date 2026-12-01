Ranikhet is a hill town, and its water comes through a tree of pipes. There are `n` water tanks, numbered `1` to `n` **from the highest to the lowest**: tank `1` stands highest on the hill and tank `n` lowest, and no two tanks are at the same height. So a bigger number always means a lower tank.

One tank is the **main tank**. Every other tank `v` gets its pipe from exactly one tank above it in the pipe tree, its **parent** `p_v`. Pipes go from a parent to its children, away from the main tank. Following parents from any tank always ends at the main tank.

Tonight there is a power cut, and the pumps are off. Water can still flow through a pipe from tank `v` to its child `c`, but **only downhill**: only if `c` is lower than `v`, that is, `c > v`. Water never flows from a child back to its parent.

The **reach** of a tank `v` is the number of tanks that get water if water is poured into tank `v` alone, counting tank `v` itself. Water goes down the pipe tree from `v`, through every downhill pipe it meets.

**Print the largest reach of any tank, and the sum of the reaches of all `n` tanks.**

Write a function `waterReach(parent)` (in Python and C: `water_reach`) that returns both numbers.

The pipe tree can be a single chain of `10^5` tanks, so a natural recursive solution goes `10^5` calls deep. That is more than the default stack of many languages allows. The sum of the reaches can be as big as `5000050000`: use a 64-bit integer for it (`long long` in C++ and C, `long` in Java).
