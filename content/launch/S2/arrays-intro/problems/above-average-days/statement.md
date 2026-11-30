Pune runs a city walking challenge. Every day the app adds up the steps of all its players and saves one number: the **step count of the day**. After `n` days, the organisers want to praise the good days.

A day is a good day if its step count is **at or above the average** of all `n` days. **How many good days were there?**

You get the step counts from day 1 to day `n`. Print the number of days whose step count is at or above the average.

Store the step counts in an array and write one function:

- `countAtOrAbove(a)` returns how many values of `a` are at or above the average of all values in `a`.

A day exactly equal to the average counts. The average does not have to be a whole number: for `7000 7001 7001` it is a bit more than 7000, so the day with 7000 does not count. A step count can be 0, and the total of all days can be far bigger than 2^31 - 1.
