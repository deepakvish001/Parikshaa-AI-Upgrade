A small court has `n` open cases, and it can hear only **one hearing a day**. Case `i` needs `need[i]` hearings to close. Every morning the judge draws one of the cases that are still open. Each open case is equally likely. That case gets the day's hearing. A case closes on the day of its last hearing, and it is never drawn again.

A lawyer wants to tell every client how long to wait. **For every case, find the expected number of the day on which it closes.** The first day is day `1`. The expected value is the average over all the ways the draws can go.

Write the function `closingDays(n, need)` (in Python and C: `closing_days`) that returns the `n` expected values.
