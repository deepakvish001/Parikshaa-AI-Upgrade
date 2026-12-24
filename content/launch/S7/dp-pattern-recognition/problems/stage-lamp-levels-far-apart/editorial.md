## Problem

**Count the settings in which every pair of neighbours differs by at least `d`.**

```text
Input   Output
3 2     2
1 3
1 3
1 3
```

With d = 2 and levels 1 to 3, the only moves are between 1 and 3, so there are 2 settings.

## Understand The Problem

- Each lamp has its own range.
- Exactly d is allowed.
- The count is taken modulo 1000000007.

> **Note:** With d = 0 there is no rule, and the answer is the product of the range sizes.

## Coming Up With The Solution

### Example 1: two lamps with levels 1 to 4 and d = 2

Level 1 of the first lamp allows 3 and 4. Level 2 allows 4. Level 3 allows 1. Level 4 allows 1 and 2. That gives 2 + 1 + 1 + 2 = 6 settings.

**Why this example?** It shows that each level has a low group and a high group of partners.

### Brute force

Try all settings. With 1500 lamps and 2000 levels this is impossible.

### Optimal

Keep how many settings of the earlier lamps end at each level. A new level v accepts earlier levels up to v − d and from v + d. Prefix sums of the earlier row give both group totals in constant time. So each lamp costs one pass for the sums and one pass for the new row. For d = 0 the groups would overlap at v, so take the whole total.

## Writing The Solution

Read the input, call `countShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stage-lamp-levels-far-apart-run]]

The time complexity is O(n · V), V = 2000 and the extra space is O(V).

Common mistake: using the two groups when d is 0. The equal level is then counted twice.

**When a new value adds up a whole range of old values, prefix sums make it one step.**
