Repair `lunch_helpers(seed, days, n, k)` so that it follows the agreed plan.

Each day, `k` different children out of `n` (numbered `0` to `n − 1`) serve lunch, and the plan covers `days` days. The **seed** fixes the random result. The **stream** is the long run of random picks a generator gives.

The agreed plan:

- The stream is the one of `np.random.default_rng(seed)`.
- Each day is one call `rng.choice(n, size=k, replace=False)`.
- Day 0 gets the first picks of the stream. Every later day gets the picks **right after** those of the day before.

The function returns the plan, an array of shape `(days, k)`, and `seen`, the number of different children who help at least once. It never raises an error, but:

- For 1 day the plan is right.
- With `seed = 1`, 3 days, 5 children and 2 helpers it gives `1 2` on all three days, and `seen` is 2. Right is `1 2`, then `0 3`, then `4 3`, and `seen` is 5.
- With 40 children, 3 helpers and 200 days, 37 children never get a turn.

The surrounding program is right: do not change it.
