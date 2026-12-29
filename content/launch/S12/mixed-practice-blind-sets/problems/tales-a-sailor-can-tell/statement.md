**Count the different tales that are believed**, modulo `1000000007`.

- A log lists island marks, one for each day: `p_1, p_2, …, p_n`.
- A **tale** is made by picking one or more days, keeping them in order, and naming the islands of those days.
- It is believed only if **every two islands named one after the other are at most `d` apart**: `|x − y| ≤ d`.
- A tale is the list of island marks, not the list of days: the same list picked from different days is one tale. For example, from the log `4, 4` there are two tales, `(4)` and `(4, 4)`.

Write the function `countTales(d, p)` (in Python and C: `count_tales`) that returns this count.
