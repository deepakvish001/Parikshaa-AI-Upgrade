At the school sports day, `n` sprinters ran the same race, and each was timed by a different volunteer. Volunteers are not equally good: for sprinter `i` we only know that the true time is **somewhere from `t - e` to `t + e`** milliseconds, both ends included.

A sprinter's place is one plus the number of sprinters with a strictly smaller true time. The place is **certain** if it is the same for every possible choice of all the true times.

**Count the sprinters whose place is certain.**

Write the function `certainPlaces(n, t, e)` (in Python and C: `certain_places`) that returns this count.
