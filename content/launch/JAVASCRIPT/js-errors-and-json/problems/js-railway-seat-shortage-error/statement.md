A railway counter books seats coach by coach. When a coach has too few seats, the clerk needs to know **how many** seats are missing, so a plain `Error` is not enough.

**Write the class `SeatError` and two functions.**

- `class SeatError extends Error`. `new SeatError(coach, short)` has `name` equal to `"SeatError"`, `message` equal to `"coach C is short by S"`, and the fields `coach` and `short`.
- `reserve(chart, coach, n)`: ask `chart.free(coach)` for the free seats. If `n` is more than that, throw a `SeatError` with the number of missing seats. Otherwise call `chart.take(coach, n)` and return `"booked N"`.
- `request(chart, coach, n)`: return what `reserve` returns. If it throws a `SeatError`, return `"waitlist S"`, where `S` is the missing number. **Any other error must go on to the caller.**

The chart is written for you: `chart.free` throws a `RangeError` for a coach that does not exist. A booking of kind `1` calls `reserve`, kind `2` calls `request`.
