A wheel has `m` notches, numbered `0` to `m - 1` round a circle, and a dot starts at notch `0`.

There are `n` turns in a fixed order. Turn number `i` moves the dot by exactly `i` notches. You only pick the direction: **clockwise** adds `i`, **anticlockwise** subtracts `i`. Numbers wrap around.

After all `n` turns the dot must stop at notch `t`.

**Find a way that uses the smallest possible number of anticlockwise turns.** If no choice of directions ends at `t`, say so.

Write the function `turnWheel(n, m, t)` (in Python and C: `turn_wheel`) that returns the turn numbers to make anticlockwise.
