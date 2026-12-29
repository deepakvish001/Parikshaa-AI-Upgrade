**Rewrite the class `LoginGuard` so that it works for any limit and any waiting time.** The starter holds the working code. It has six flags and can only lock after 3 wrong tries, for 30 seconds.

One guard watches one account.

- `LoginGuard(limit, wait)`: lock after `limit` wrong tries in a row, for `wait` seconds.
- `tryLogin(right, now)`: somebody tries to log in at second `now`; `right` is true when the password is right. It returns a word:
  - `locked` when the account is locked at that moment. The password is not looked at, the try is not counted, and the lock does not get longer.
  - `in` when the password is right. The wrong tries before it are forgotten.
  - `wrong` when the password is wrong. If this is wrong try number `limit` in a row, the account is locked from now on. This try itself still returns `wrong`.
- `secondsLeft(now)`: **new**. Returns how many seconds the lock still lasts, `0` when there is no lock.

A lock made at second `t` covers every second before `t + wait`. At second `t + wait` the account is open again, and the count of wrong tries starts from 0.

The program keeps many guards at once, each with its own limit. Its clock never goes back.

In Python the methods are `try_login` and `seconds_left`.
