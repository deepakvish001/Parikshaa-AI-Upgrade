A bus at the depot has a fixed number of seats, and the number of people on it keeps changing.

**Declare two names and two functions.**
- `SEATS`: the number `capacity` (already read for you). It must be impossible to give it a new value.
- `onBoard`: the number of people on the bus, `0` at the start. It must be possible to give it a new value.
- `board(k)`: if all `k` people fit, they get on and it returns `true`. Otherwise nobody gets on and it returns `false`.
- `leave(k)`: `k` people get down. If fewer than `k` are on the bus, all of them get down.

The program around your code is written. When the bus returns to the depot, it sets `onBoard = 0` itself. At the very end it tries to change `SEATS` and prints `locked` if JavaScript refuses, `open` if not.
