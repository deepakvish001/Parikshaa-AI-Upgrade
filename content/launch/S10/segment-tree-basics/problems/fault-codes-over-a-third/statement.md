Under updates, list the codes shown by more than one third of the meters `l` to `r`.

`n` meters stand in a row, and meter `i` shows the code `c[i]`. A code is **widespread** in a stretch if **strictly more than one third** of its meters show it.

There are `q` events, in order:
- `1 i x`: meter `i` now shows `x`.
- `2 l r`: **print all codes widespread among meters `l` to `r`**, smallest first. If there is none, print `-1`.

For example, among 6 meters a code must be shown by at least 3. Two is exactly one third, so it is not enough.

Write the function `commonCodes(code, events)` (in Python and C: `common_codes`) that returns, for every event of type 2, its list of widespread codes. The list is empty when there is none.
