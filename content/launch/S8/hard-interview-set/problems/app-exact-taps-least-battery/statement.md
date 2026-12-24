A test robot taps through a phone app with `v` screens, numbered `1` to `v`. There are `e` buttons. A button `a b c` is on screen `a`, opens screen `b` and uses `c` units of battery each time it is tapped. A button may open the same screen it is on. Screens and buttons can be used again and again.

The robot starts on screen `1`. It must tap **exactly** `k` times and be on screen `v` after the last tap.

**Find the least total battery it needs.** If this cannot be done in exactly `k` taps, print `-1`.

Write the function `cheapestTaps(v, buttons, k)` (in Python and C: `cheapest_taps`).
