A school picks one roll number for each of `k` days. That child cleans the board. A computer does the picking with a **generator**: a small machine that gives one random-looking number after another.

You start the machine with a whole number called the **seed**. The seed fixes everything that comes out later. In NumPy:

- `np.random.default_rng(seed)` makes a new machine, set to its very beginning.
- `rng.integers(lo, hi, size=k)` takes the next `k` whole numbers out of the machine `rng`. Each is at least `lo` and **less than** `hi`. The same number may come twice.

**Write `duty_lists(seed, k, lo, hi)`.** It returns three arrays of `k` numbers each:

1. `first`: make machine A with the seed and take `k` numbers.
2. `again`: make a **new** machine B with the **same** seed and take `k` numbers from it.
3. `more`: go back to machine A, which is still where you left it, and take its next `k` numbers.

Take each list with exactly one call `integers(lo, hi, size=k)`. The program around your function reads the cases and prints the three lists.
