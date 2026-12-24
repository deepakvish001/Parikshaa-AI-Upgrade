An old hospital lift serves floors `1` to `n` and has two buttons. **Up** moves exactly `u` floors up, and **down** moves exactly `d` floors down. A press is allowed only if the lift lands inside the building, on a floor that is not closed for cleaning. It may pass closed floors.

The motor overheats, so **the same button can never be pressed three times in a row**.

**Find the fewest presses needed to go from floor `s` to floor `t`, or `-1` if it cannot be done.**

Write the function `liftPresses(n, s, t, u, d, closed)` (in Python and C: `lift_presses`).
