A village priest keeps a calendar. Family `i` holds a puja on day `s_i`, and then again after every `p_i` days: on days `s_i`, `s_i + p_i`, `s_i + 2·p_i` and so on, for ever. All periods are small, but there are many families.

The priest cannot be in two houses on one day, so he wants to know which families can ever clash.

**Count the pairs of families (i, j), with i < j, whose puja days have at least one day in common.** The common day may be very far in the future.

Write the function `clashingPairs(n, period, start)` (in Python and C: `clashing_pairs`) that returns the count.
