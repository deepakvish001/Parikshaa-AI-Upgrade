A sensor in a hospital lift writes down the height every `h` seconds. The repair team wants the speed **at** each reading, not between readings, so there must be as many speeds as readings.

They agree on two rules for the slope at reading `i`:

- **Inside the row**, where reading `i` has a neighbour on both sides: the slope of the straight line that joins the reading before it to the reading after it.
- **At the first and at the last reading**, where one neighbour is missing: take the three readings nearest to that end. Exactly one curve of the form $p(x) = A x^2 + B x + C$ passes through them (it may be a straight line). Use the exact slope of this curve at the end reading itself.

**Write `reading_slopes(y, h)`.** `y` is a 1-D float array of `n` heights with `n` at least 3, and `h` is the time between two readings next to each other, one float above 0. Return the `n` slopes in the order of the readings, as a list or an array. Do not change `y`.

The program around your function reads the cases and prints the results.
