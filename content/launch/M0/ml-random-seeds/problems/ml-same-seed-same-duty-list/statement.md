Draw three lists of random whole numbers to show how a seed and a generator behave.

A **generator** gives one random-looking number after another. The **seed** you start it with fixes everything that comes out later.

- `np.random.default_rng(seed)` makes a new generator, set to its very beginning.
- `rng.integers(lo, hi, size=k)` takes the next `k` whole numbers from `rng`. Each is at least `lo` and **less than** `hi`. Numbers may repeat.

**Write `duty_lists(seed, k, lo, hi)`.** **Return three arrays of `k` numbers each:**

1. `first`: make generator A with the seed and take `k` numbers.
2. `again`: make a **new** generator B with the **same** seed and take `k` numbers from it.
3. `more`: go back to A, which is still where you left it, and take its next `k` numbers.

Take each list with exactly one call `integers(lo, hi, size=k)`. The surrounding program reads the cases and prints the three lists.
