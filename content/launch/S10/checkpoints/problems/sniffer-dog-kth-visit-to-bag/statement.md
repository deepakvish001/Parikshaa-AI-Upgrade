A sniffer dog checks a row of `n` bags, numbered `1` to `n`. At second `0` the dog is at bag `s` and faces bag `n`. Every second it moves to the next bag in the direction it faces. **At bag `n` it turns back towards bag `1`, and at bag `1` it turns towards bag `n` again**, without waiting. It never stops. If `n = 1`, the dog stays at the only bag.

The dog **sniffs** the bag it is at, once at every second `0, 1, 2, ...`.

You are asked `q` separate questions, each with its own `n`, `s`, `p` and `k`. **At which second does the dog sniff bag `p` for the `k`-th time?**

Write the function `sniffTimes(queries)` (in Python and C: `sniff_times`) that returns the answer to every question.
