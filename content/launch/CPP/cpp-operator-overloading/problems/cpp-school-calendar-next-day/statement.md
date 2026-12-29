Write both forms of `++` for `struct Date { int day; int month; int year; };`, as `Date& operator++(Date& d)` and `Date operator++(Date& d, int)`.

- `++d` moves `d` to the next day and gives back `d` itself.
- `d++` moves `d` to the next day and gives back the date it was **before**.
- February has 29 days in a leap year: a year that divides by 400, or divides by 4 and not by 100.

The program is written. For each date `d` it does `Date old = d++;`, prints `old` and `d`, then does `++(++d);` and prints `d` again.
