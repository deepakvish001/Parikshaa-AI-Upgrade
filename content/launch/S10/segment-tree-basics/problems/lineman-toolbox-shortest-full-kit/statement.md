A power line has `n` poles in a row. The box on pole `i` holds some spare parts. There are `b` kinds of parts, numbered `0` to `b - 1`. The box is written as one number `kit[i]`: bit `j` of it is 1 if the box has part `j`.

A repair needs **all `b` kinds**. The lineman picks some **consecutive** poles and opens every box on them.

You get `q` events, in order:

- `1 i x`: the box on pole `i` is refilled, now `kit[i] = x`.
- `2 l r`: the lineman may use only poles `l` to `r`. **Print the smallest number of consecutive poles among them whose boxes together have all `b` kinds.** If even all of poles `l` to `r` are not enough, print `-1`.

Write the function `shortestKits(b, kit, events)` (in Python and C: `shortest_kits`) that returns the answers of the events of type 2.
