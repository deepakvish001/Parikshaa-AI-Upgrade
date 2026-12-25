Islands in a long chain are marked by their distance from the harbour. An old sailor's log lists the island he visited on each day: `p_1, p_2, …, p_n`.

To tell a **tale**, he picks one or more days, keeps them in order, and names the islands of those days. The listener believes it only if **every two islands named one after the other are at most `d` apart**: `|x − y| ≤ d`.

**Count the different tales that are believed**, modulo `1000000007`. A tale is the list of island marks, not the list of days: the same list picked from different days is one tale. For example, from the log `4, 4` there are two tales, `(4)` and `(4, 4)`.

Write the function `countTales(d, p)` (in Python and C: `count_tales`) that returns this count.
