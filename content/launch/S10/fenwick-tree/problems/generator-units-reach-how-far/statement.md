Find how far a backup generator can power houses in order.

- `n` houses are on one side of a street. House `i` needs `need[i]` units.
- A generator at house `l` feeds houses `l, l+1, l+2, ...` in order. A house gets power only if **all** its need can be given. At the first house that cannot be fully fed, supply stops.

There are `q` messages:

- `1 i x`: the need of house `i` becomes `x`.
- `2 l s`: a generator with `s` units is connected at house `l`. It is only a plan; nothing is used up.

**For every message of type 2, print the last house that gets power, or `l-1` if not even house `l` does.** Write the function `farthestHouse(n, need, ops)` (in Python and C: `farthest_house`).
