## Problem

**Add the cube of the size of every group over all patterns of blocked roads.**

```text
Input       Output
5           608
1 1 1 1 1
1 1 1 1
```

With all four roads open there is one group of 5 and 125 calls. With more roads blocked the big group shrinks and single villages appear. All 16 patterns add up to 608.

## Understand The Problem

- A group is a connected piece after the blocked roads are removed.
- Every road is blocked or open on its own, so there are `2^(n-1)` patterns.
- The answer is a sum, taken modulo `1000000007`.

> **Note:** A group with no people adds 0, but its villages still connect others.

## Coming Up With The Solution

### Example 1: three villages in a line with one person each

The line 1-2-3 has 4 patterns. Both open gives 27. One blocked gives 8 + 1 = 9, and this happens twice. Both blocked gives 3. The total is 48.

**Why this example?** It shows that the same group appears in many patterns, so we should count groups together instead of patterns.

### Brute force

Go through every pattern and measure the groups. With 60000 villages there are 2^59999 patterns, which is impossible.

### Optimal

When we merge child `v` into `u`, only the group that contains `u` can still grow. For it keep the sum over patterns of 1, S, S² and S³. Road open: the size becomes S + T, so S² and S³ expand by the binomial rule, and each power of S pairs with a power of T. Road blocked: the size of `u` stays S, repeated once for each child pattern, and the child group is finished, so add its cube sum to a finished total. Both finished totals are repeated by the other side's pattern count, twice for the two road states.

## Writing The Solution

Read the input, call `totalRadioCalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snow-blocked-roads-radio-tripl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to multiply one side's finished total by the number of patterns on the other side.

**To sum powers of component sizes, carry all the lower powers and merge them by the binomial rule.**
