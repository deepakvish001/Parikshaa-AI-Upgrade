**Find the bug.** Every school day, `k` different children out of `n` help to serve lunch. The children have the numbers `0` to `n − 1`. A program makes the plan for `days` days at once.

A **seed** is a whole number that fixes a random result, so the office can print the same plan again. A **generator** is made from the seed and gives a long **stream** of random picks, one after another. The office agreed on this plan:

- The stream is the one of `np.random.default_rng(seed)`.
- Each day is one call `rng.choice(n, size=k, replace=False)`: `k` different children.
- Day 0 gets the first picks of the stream. Every later day gets the picks that come **right after** those of the day before.

Someone has written `lunch_helpers(seed, days, n, k)`; it is in your editor. It returns the plan, an array of shape `(days, k)`, and `seen`, the number of different children who help at least once. It never stops with an error. But look:

- For 1 day the plan is right.
- With `seed = 1`, 3 days, 5 children and 2 helpers it gives `1 2` on all three days, and `seen` is 2. The right plan is `1 2`, then `0 3`, then `4 3`, and `seen` is 5.
- With 40 children, 3 helpers and 200 days, 37 children never get a turn.

**Repair `lunch_helpers(seed, days, n, k)`** so that it follows the agreed plan. The program around the function is right: do not change it.
