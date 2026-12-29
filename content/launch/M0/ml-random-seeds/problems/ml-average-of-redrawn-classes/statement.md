Resample a class `times` times and return the smallest, middle and largest of the averages.

A **redrawn class** also has `n` children, each picked from the **whole** old class, so one child can come twice or more and another not at all.

The picks come from a random generator started with `seed`: the same seed always gives the same picks. Call these two lines once, as they stand:

- `rng = np.random.default_rng(seed)`
- `picks = rng.integers(0, n, size=(times, n))`

Row `b` of `picks` is redrawn class `b`: `n` indices from 0 to `n - 1`, each pointing to a child in `marks`.

**Write `redrawn_averages(marks, times, seed)`.** `marks` is a 1-D array of `n` whole numbers. Take the average mark of each redrawn class.

**Return three numbers: the smallest, the middle and the largest of the `times` averages.**

For the middle, sort the averages. If `times` is odd, take the one in the middle; if even, the average of the two in the middle.

The surrounding program reads the cases and prints the results.
