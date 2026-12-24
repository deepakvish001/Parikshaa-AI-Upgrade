You made a small app, and you wrote down its downloads for `n` days in a row: `a[1], a[2], ..., a[n]`.

A **big fall** is a pair of days `i` and `j` where `i` comes before `j`, and day `i` had **more than `d` downloads more** than day `j`. In other words, `a[i] - a[j] > d`. The days need not be next to each other.

**Count the big falls.** A difference of exactly `d` is not a big fall.

Write the function `bigFalls(a, d)` (in Python and C: `big_falls`) that returns the count.
