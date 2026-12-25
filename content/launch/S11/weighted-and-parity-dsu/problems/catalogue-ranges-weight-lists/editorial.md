## Problem

**After each report, count the weight lists that are still possible, and throw away a report that leaves none.**

```text
Input    Output
3 4      16
1 10     2
5 8      NO
1 4      2
1 2 3
2 3 -2
1 3 5
1 3 1
```

The first report joins coins 1 and 2, so coin 1 can be only 2 to 5. Coin 3 is still free with 4 weights, so there are 16 lists.

## Understand The Problem

- A report ties two coins: choosing one weight fixes the other.
- A group of tied coins has exactly one free value.
- A thrown away report changes nothing at all.

> **Note:** Without any report the count is the product of all `hi - lo + 1`.

## Coming Up With The Solution

### Example 1: two coins with short ranges

Take coin 1 from 1 to 6 and coin 2 from 4 to 9, so 36 lists. The report says coin 2 is 5 heavier. Coin 2 at least 4 needs coin 1 at least -1, and coin 2 at most 9 needs coin 1 at most 4. Together with 1 to 6 this leaves 1 to 4, so 4 lists.

**Why this example?** Neither catalogue range alone shows the answer. Both must be moved to the same coin.

### Brute force

List every possible weight list and filter it by each report. With ranges up to a billion wide this cannot even start.

### Optimal

Keep a union-find with `shift`, the difference from a coin to its parent. Each root also keeps `[low, high]`, the values it may still take. To join roots with `x_rb = x_ra + w`, the new range of `ra` is `[low_ra, high_ra]` cut with `[low_rb - w, high_rb - w]`. If it is empty, reject. Otherwise divide the total by the two old lengths and multiply by the new one. The modulus is prime and every length is smaller than it, so the inverse always exists. A report inside one group only needs `pb - pa == d`.

## Writing The Solution

Read the input, call `weightLists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:catalogue-ranges-weight-lists-run]]

The time complexity is O(q (log n + log M)) and the extra space is O(n).

Common mistake: Changing the root's range before knowing that the report is accepted, or moving the range with the wrong sign when the roots are swapped.

**Differences leave one free value per group, so every limit can be moved to the root.**
