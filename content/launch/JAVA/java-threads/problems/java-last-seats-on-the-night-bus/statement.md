A night bus has `seats` seats, and several ticket counters sell them. Sometimes a few counters sell **at the same moment**, each on its own thread.

**Write the class `Bus`.**

- `Bus(int seats)` starts with all seats free.
- `boolean book(int k)`: if at least `k` seats are free, call `Gate.pause()` (the printing of the ticket), then take the `k` seats and return `true`. Otherwise change nothing and return `false`. `Gate.pause()` must come **after the check and before the seats are taken**.
- `boolean cancel(int k)`: if at least `k` seats are booked, free `k` of them and return `true`, else return `false`.
- `int left()` returns the number of free seats.

The bus must never sell a seat twice, however the threads run. The program around the class is written for you and makes the calls.
