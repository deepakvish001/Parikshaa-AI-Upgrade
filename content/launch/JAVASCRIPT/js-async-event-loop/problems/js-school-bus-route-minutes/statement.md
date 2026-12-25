Several school buses drive at the same time. The route of a bus is a string with one letter for each stop, in order:

- `T`: there is a traffic light before the stop. The bus waits for **a timer of 0 ms**.
- `S`: the road is clear. The bus only pauses with one `await null`.

**Write the async function `ride(bus, route, log)`.** For each stop `i` (counting from 1) it first waits as the letter says, then writes `log(bus + " stop " + i)`. After the last stop it returns the string `bus + " done"`, without any further `await`. For a `T`, make a promise that a 0 ms timer resolves, and await it once.

The program around it is written for you. It first starts a school clock that writes `minute 1` to `minute m`, one timer for each. Then it calls `ride` for every bus without waiting, writes `flag down`, and writes every returned string when it arrives.
