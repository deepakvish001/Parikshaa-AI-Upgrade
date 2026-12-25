A nurse has to dress the wounds of `n` patients, one patient at a time. A wound gets worse while it waits: if the nurse **starts** patient `i` at minute `T`, the dressing takes `a_i + b_i × T` minutes.

She starts at minute `0`, and each next dressing starts the moment the previous one ends. She may choose the order of the patients.

**Find the earliest minute at which all `n` dressings can be finished.** This number can be huge, so print its remainder when divided by `1000000007`. Note: you must find the truly smallest minute first, and take the remainder only after that.

Write the function `lastMinute(a, b)` (in Python and C: `last_minute`) that returns this remainder.
