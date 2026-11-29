Meera runs a small calendar press in Jaipur. A normal wall calendar has 28 days in February. In a **leap year** February has 29 days, so the press must print a different February page.

A year `y` is a leap year by this rule:

- If `y` is divisible by 400, it is a leap year.
- Otherwise, if `y` is divisible by 100, it is not a leap year.
- Otherwise, if `y` is divisible by 4, it is a leap year.
- Every other year is not a leap year.

So 2024 and 2000 are leap years, and 1900 and 2023 are not.

Shops send Meera orders for a range of years, from `y1` to `y2`. **For each order, print how many years from `y1` to `y2` are leap years.** Both `y1` and `y2` are part of the range.

Write it with two functions:

- `isLeap(y)` returns true if `y` is a leap year;
- `countLeapYears(y1, y2)` returns the number of leap years from `y1` to `y2`, and it should use `isLeap`.

If no year in the range is a leap year, print 0.
