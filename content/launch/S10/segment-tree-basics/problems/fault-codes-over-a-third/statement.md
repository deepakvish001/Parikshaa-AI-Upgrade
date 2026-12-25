`n` smart meters are installed in a row, and meter `i` shows the fault code `c[i]`. The control room calls a code **widespread** in a stretch of meters if it is shown by **strictly more than one third** of the meters in that stretch.

You get `q` events, in order:
- `1 i x`: meter `i` now shows the code `x`.
- `2 l r`: **print all codes that are widespread among meters `l` to `r`**, smallest first. If there is none, print `-1`.

For example, among 6 meters a code must be shown by at least 3 of them. Two is exactly one third, so it is not enough.

Write the function `commonCodes(code, events)` (in Python and C: `common_codes`) that returns, for every event of type 2, its list of widespread codes. The list is empty when there is none.
