Find the route with the best chance of delivering a letter from office `s` to office `t`. There are `n` post offices, numbered `1` to `n`. Some pairs are joined by a runner path that works in both directions.

On a path between offices `u` and `v`, a letter arrives safely with a chance of `p` percent. Two offices may have more than one path.

A letter goes through any chain of paths. It arrives only if it survives **every** path of the chain, and the paths fail independently. So the chance of a route is the product of the chances of its paths.

**Find the highest chance that a letter from `s` reaches `t`,** as a number from 0 to 1.

Write the function `bestChance(n, paths, s, t)` (in Python and C: `best_chance`) that returns this number.
