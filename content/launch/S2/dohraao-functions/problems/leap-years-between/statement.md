**For each of `t` orders, print how many years from `y1` to `y2`, both included, are leap years.**

A year `y` is a leap year by this rule:

- If `y` is divisible by 400, it is a leap year.
- Otherwise, if `y` is divisible by 100, it is not.
- Otherwise, if `y` is divisible by 4, it is.
- Every other year is not. (February has 29 days in a leap year, else 28.)

So 2024 and 2000 are leap years; 1900 and 2023 are not.

Write two functions:

- `isLeap(y)` returns true if `y` is a leap year;
- `countLeapYears(y1, y2)` returns the number of leap years from `y1` to `y2`, using `isLeap`.

If there are none, print 0.
