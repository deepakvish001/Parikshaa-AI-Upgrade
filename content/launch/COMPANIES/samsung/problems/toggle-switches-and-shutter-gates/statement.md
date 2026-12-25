A guard walks through a mall given as `R` rows and `C` columns. `S` is the start, `E` the exit, `#` a wall and `.` free floor. Letters `a` to `d` are floor switches and `A` to `D` are shutter gates.

At the start every gate is closed. **Each time** the guard steps onto switch `a`, every gate `A` flips: closed becomes open and open becomes closed. The same holds for `b` and `B`, and so on. A closed gate cannot be entered. One step goes up, down, left or right, and standing still is not allowed.

**Find the fewest steps from `S` to `E`, or -1 if the exit cannot be reached.**

Write the function `fewestSteps(mall)` (in Python and C: `fewest_steps`).
