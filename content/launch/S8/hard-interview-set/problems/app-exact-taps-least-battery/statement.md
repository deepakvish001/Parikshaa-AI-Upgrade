**Find the least total battery needed to start on screen `1`, tap exactly `k` times, and be on screen `v` after the last tap.** If this cannot be done in exactly `k` taps, print `-1`.

The app has `v` screens, numbered `1` to `v`, and `e` buttons. A button `a b c`:

- is on screen `a`;
- opens screen `b` (which may be `a` itself);
- uses `c` units of battery each time it is tapped.

Screens and buttons can be used again and again.

Write the function `cheapestTaps(v, buttons, k)` (in Python and C: `cheapest_taps`).
