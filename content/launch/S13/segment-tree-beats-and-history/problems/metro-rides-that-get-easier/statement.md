**For each question `l r`, count the easy rides with `l ≤ a < b ≤ r`.** `n` stations stand in a row, station `i` with `c_i` people.

A ride `a → b` (`a < b`) is **easy** if both hold:

- no station from `a` to `b` has more people than station `a`;
- no station from `a` to `b` has fewer people than station `b`.

Equal numbers are allowed: another station on the way may have as many as `a`, or as few as `b`.

Write `easyRides(crowd, questions)` (in Python and C: `easy_rides`) that returns the answers in order of the `q` questions.
