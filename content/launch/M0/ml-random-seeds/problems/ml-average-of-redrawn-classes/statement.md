A class of `n` children wrote a test, and the teacher knows the average. With slightly different children it would have been a bit different. How different? She has no other class, so she draws new ones from this one.

A **redrawn class** also has `n` children. Each of them is picked from the **whole** old class, so the same child can come twice or more, and another not at all. She makes `times` redrawn classes and takes the average mark of each one.

The picks come from a random generator. It is started with a `seed`, a number that fixes all its random numbers: the same seed always gives the same picks. To get exactly the picks we expect, call these two lines once, as they stand:

- `rng = np.random.default_rng(seed)`
- `picks = rng.integers(0, n, size=(times, n))`

Row `b` of `picks` is redrawn class `b`: `n` indices from 0 to `n - 1`, each pointing to a child in `marks`.

**Write `redrawn_averages(marks, times, seed)`.** `marks` is a 1-D array of `n` whole numbers. Return three numbers: the **smallest**, the **middle** and the **largest** of the `times` averages.

For the middle, put the averages in rising order. If `times` is odd, take the one in the middle. If `times` is even, take the average of the two in the middle.

The program around your function reads the cases and prints the results.
