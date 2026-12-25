A metro line in Kolkata has `n` stations in a row. At station `i` there are `c_i` people on the platform.

A ride goes from a station `a` to a later station `b` (`a < b`) and passes all stations between them. Meena calls the ride `a → b` **easy** if both of these hold:

- No station from `a` to `b` has more people than station `a`.
- No station from `a` to `b` has fewer people than station `b`.

So she starts at the worst crowd of the ride and ends at the best one. Equal numbers are allowed: another station on the way may have as many people as `a`, or as few as `b`.

There are `q` questions. **For a question `l r`, count the easy rides that stay inside the stations `l` to `r`, that is, with `l ≤ a < b ≤ r`.**

Write the function `easyRides(crowd, questions)` (in Python and C: `easy_rides`) that returns the answers in the order of the questions.
