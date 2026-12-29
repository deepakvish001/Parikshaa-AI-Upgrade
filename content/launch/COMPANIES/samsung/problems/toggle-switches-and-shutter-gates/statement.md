A mall is `R` rows and `C` columns: `S` start, `E` exit, `#` wall, `.` free floor. Letters `a` to `d` are floor switches and `A` to `D` are gates. **Find the fewest steps from `S` to `E`, or -1 if the exit cannot be reached.**

- At the start every gate is closed.
- **Each time** you step onto switch `a`, every gate `A` flips: closed becomes open and open becomes closed. The same holds for `b` and `B`, and so on.
- A closed gate cannot be entered.
- One step goes up, down, left or right; standing still is not allowed.

Write the function `fewestSteps(mall)` (in Python and C: `fewest_steps`).
