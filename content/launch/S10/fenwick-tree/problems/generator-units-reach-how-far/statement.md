There are `n` houses on one side of a street. House `i` needs `need[i]` units of power today. When a transformer fails, the board connects a backup generator at some house `l`. The generator feeds houses `l, l+1, l+2, ...` in this order. A house gets power only if **all** of its need can be given. At the first house that cannot be fully fed, the supply stops.

There are `q` messages:
- `1 i x`: the need of house `i` becomes `x`.
- `2 l s`: a generator with `s` units is connected at house `l`. It is only a plan, nothing is used up.

**For every message of type 2, print the last house that gets power. If not even house `l` gets it, print `l-1`.** Write the function `farthestHouse(n, need, ops)` (in Python and C: `farthest_house`).
