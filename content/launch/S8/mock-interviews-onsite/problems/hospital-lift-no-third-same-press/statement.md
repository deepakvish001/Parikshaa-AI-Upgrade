**Find the fewest button presses needed to take a lift from floor `s` to floor `t`, or `-1` if it cannot be done.**

The lift serves floors `1` to `n` and has two buttons:

- **up** moves exactly `u` floors up;
- **down** moves exactly `d` floors down.

A press is allowed only if the lift lands inside the building, on a floor that is not closed. It may pass closed floors. **The same button can never be pressed three times in a row.**

Write the function `liftPresses(n, s, t, u, d, closed)` (in Python and C: `lift_presses`).
