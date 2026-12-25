A bus has `r` rows of seats. Each row is a string: `.` is a free seat, `x` a taken one, `#` a broken one. Rows may have different lengths. The conductor counts every request that goes wrong, and the office must still learn **exactly what** went wrong.

**Write two functions.**

`char seatAt(const vector<string>& bus, int row, int seat)` returns the character of the seat (`row` and `seat` count from 1).
- If there is no such row, or no such seat in that row, it throws `std::out_of_range` (the class that `at()` throws).
- If the seat is broken, it throws `std::invalid_argument`.

`void runLogged(const function<void()>& job, int& faults)` runs `job`. If `job` throws **anything at all**, it adds 1 to `faults` and lets the very same exception, with its own type, travel on to the caller.

The program around your functions is written for you. It runs every request through `runLogged`, catches what comes out and prints a line by the type it sees. At the end it prints `faults`.
