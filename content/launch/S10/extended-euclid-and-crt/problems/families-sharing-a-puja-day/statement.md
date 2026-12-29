Count the pairs of families whose puja days ever fall on the same day.

- Family `i` holds a puja on day `s_i`, then every `p_i` days: on `s_i`, `s_i + p_i`, `s_i + 2·p_i` and so on, for ever.
- All periods are small, but there are many families.

**Count the pairs of families (i, j), with i < j, whose puja days have at least one day in common.** The common day may be very far in the future.

Write the function `clashingPairs(n, period, start)` (in Python and C: `clashing_pairs`) that returns the count.
