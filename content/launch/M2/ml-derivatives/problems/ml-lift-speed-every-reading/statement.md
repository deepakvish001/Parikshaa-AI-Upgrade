From heights sampled every `h` seconds, return the speed at each of the `n` readings.

- **Inside the row**, where reading `i` has a neighbour on both sides: the slope of the straight line joining the reading before it to the reading after it.
- **At the first and last reading:** a neighbour is missing, and with `n` at least 3, take the three nearest that end. Exactly one curve $p(x) = A x^2 + B x + C$ passes through them (it may be a straight line). Use this curve's exact slope at the end reading.

**Write `reading_slopes(y, h)`.** `y` is a 1-D float array of heights, `n` of them, with `n` at least 3, `h` is the time between neighbouring readings, a float above 0.

**Return the `n` slopes in reading order**, as a list or array. Do not change `y`. The surrounding program reads the cases and prints the results.
