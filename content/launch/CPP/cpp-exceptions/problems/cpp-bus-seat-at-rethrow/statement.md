Write two functions: one returns the character of a bus seat and throws on a bad request, the other runs a job, counts its failure and passes the exception on.

The bus is a list of `r` row strings: `.` is a free seat, `x` a taken one, `#` a broken one. Rows may have different lengths.

`char seatAt(const vector<string>& bus, int row, int seat)` returns the seat's character (`row` and `seat` count from 1).
- No such row, or no such seat in that row: throw `std::out_of_range` (the class that `at()` throws).
- Broken seat: throw `std::invalid_argument`.

`void runLogged(const function<void()>& job, int& faults)` runs `job`. If `job` throws **anything at all**, add 1 to `faults` and let **the very same exception, with its own type**, travel on to the caller.

The rest is written: it runs every request through `runLogged`, prints a line by the exception type it catches, and prints `faults` at the end.
