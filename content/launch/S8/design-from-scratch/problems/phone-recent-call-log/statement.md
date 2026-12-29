Design a call log that keeps only the last `k` calls.

When the log is full and a new call comes, the **oldest** call is thrown out.

**Build the class `CallLog`.**

- `CallLog(k)` makes an empty log with room for `k` calls.
- `add(number)` saves a new call from `number`. It returns nothing.
- `at(i)` returns the number of the `i`-th newest call, where `i = 1` is the latest one. It returns `-1` if the log has fewer than `i` calls.
- `drop()` deletes the oldest call and returns its number, or `-1` if the log is empty.

The program reads the operations and prints what `at` and `drop` return.

In C the functions are `log_add`, `log_at`, `log_drop`.
