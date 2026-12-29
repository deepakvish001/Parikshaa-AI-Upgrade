For each of `n` court cases, find the expected number of the day on which it closes.

- The court holds **one hearing a day**. Case `i` needs `need[i]` hearings to close.
- Every morning the judge draws one of the cases still open, each equally likely. That case gets the day's hearing.
- A case closes on the day of its last hearing, and is never drawn again.

The first day is day `1`. The expected value is the average over all the ways the draws can go.

Write the function `closingDays(n, need)` (in Python and C: `closing_days`). **Return the `n` expected values.**
