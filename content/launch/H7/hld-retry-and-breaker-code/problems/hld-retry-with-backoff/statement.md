**Write a function `deliver` that sends one milk reading from a village booth to the head office, and tries again, after a growing wait, when it is worth it.**

The program calls `deliver(call, sleep, jitter, base, cap, limit)` for each reading. All times are whole milliseconds.

- `call()` sends the reading once and returns a status. It takes some time on the fake clock.
- `sleep(ms)` waits `ms` milliseconds on the fake clock.
- `jitter()` returns the next given number, from 0 to 100. Take one only when you are about to wait, exactly one for each wait.

**The calls.** Make the first call at once, with no wait. Make at most `limit` calls in all, the first one included. Return the status of the last call you made.

| status | meaning | what next |
|---|---|---|
| `ok` | the reading is saved | stop |
| `busy` | the office has too much work | try again |
| `lost` | no answer came | try again |
| `wrong` | the reading itself has a mistake | stop |
| `barred` | this booth may not send | stop |

**The wait** before retry number `k` (`k` is 1 for the first retry):

1. `full` is `base` × 2^(`k` − 1), but never more than `cap`.
2. The wait is `full` × `j` / 100, rounded down, where `j` is the number from `jitter()`.

Do not wait after the last call, just return its status. A wait can also be 0. The office saves a reading only once, so sending it twice does no harm.

**In Java, C++ and JavaScript.**

- Java: the three functions are called as `call.get()`, `sleep.accept(ms)` and `jitter.getAsInt()`. `deliver` belongs to `Booth`. Compare a status with `equals`.
- C++ and JavaScript: call them as in the statement, `call()`, `sleep(ms)` and `jitter()`. `ms` is a whole number: in JavaScript round it down yourself.
