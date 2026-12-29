For each question, find the second at which the dog sniffs bag `p` for the `k`-th time.

- There are `n` bags numbered `1` to `n`. At second `0` the dog is at bag `s`, facing bag `n`.
- Each second it moves to the next bag in its direction. **At bag `n` it turns towards bag `1`, and at bag `1` towards bag `n`**, without waiting. If `n = 1`, it stays.
- It sniffs the bag it is at, once at every second `0, 1, 2, ...`.
- There are `q` separate questions, each with its own `n`, `s`, `p` and `k`.

**At which second does it sniff bag `p` for the `k`-th time?**

Write the function `sniffTimes(queries)` (in Python and C: `sniff_times`) that returns every answer.
