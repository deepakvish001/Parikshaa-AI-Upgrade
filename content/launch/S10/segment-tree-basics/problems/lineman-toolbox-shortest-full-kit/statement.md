Under updates, find the fewest consecutive poles in `l..r` whose boxes together hold all `b` kinds of parts.

`n` poles stand in a row. There are `b` kinds of parts, numbered `0` to `b - 1`. The box on pole `i` is one number `kit[i]`: bit `j` is 1 if it has part `j`.

There are `q` events, in order:

- `1 i x`: now `kit[i] = x`.
- `2 l r`: only poles `l` to `r` may be used. **Print the smallest number of consecutive poles among them whose boxes together have all `b` kinds.** If even all of poles `l` to `r` are not enough, print `-1`.

Write the function `shortestKits(b, kit, events)` (in Python and C: `shortest_kits`) that returns the answers of the events of type 2.
