Meena's potter wheel has `m` notches on its rim, numbered `0` to `m - 1` around the circle. A clay dot starts at notch `0`.

She makes `n` turns in a fixed order. Turn number `i` moves the dot by exactly `i` notches. For each turn she only picks the direction: **clockwise** adds `i`, **anticlockwise** subtracts `i`. The numbers wrap around the circle.

After all `n` turns the dot must stop at notch `t`. Anticlockwise turns tire her wrist.

**Find a way that uses the smallest possible number of anticlockwise turns.** If no choice of directions ends at `t`, say so.

Write the function `turnWheel(n, m, t)` (in Python and C: `turn_wheel`) that returns the turn numbers to make anticlockwise.
