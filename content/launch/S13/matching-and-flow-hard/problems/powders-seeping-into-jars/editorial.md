## Problem

**Find the first whole minute by which all powders can be in the jars.**

```text
Input   Output
4 2     2
6 1
4 2
3 3
2 2
9 1
6 2
```

All jars must be full. Jar 1 holds 6 grams and gets at most 3 grams in a minute, so one minute is too short. In two minutes everything fits, so the answer is 2.

## Understand The Problem

- Every pair of a jar and a powder has its own limit `k · t_i · s_j`.
- If the jars are too small in total, more time does not help.
- Parts of a gram are allowed, but `k` is whole.

> **Note:** Larger `k` only adds room, so there is one first good minute.

## Coming Up With The Solution

### Example 1: two narrow jars

Two jars hold 9 grams each with width 1, and a third holds 4 with width 9. The powders are 9, 9 and 4 grams with fineness 1, 1 and 9. The narrow jars must take 18 grams. The fine powder gives 4 at most. The others give `2k` each, so `4k ≥ 14` and `k = 4`.

**Why this example?** Each narrow jar alone can be full after 3 minutes. Only both together show that 4 are needed.

### Brute force

Run a flow for each `k`. With 30000 jars and 30000 powders there are 900 million pairs.

### Optimal

By the smallest cut, `k` is enough if every set X of jars satisfies `a(rest) + sum of min(b_j, k · s_j · T) ≥ sum of b`, where `T` is the width of X. The second part is concave in `T`, so it lies under its tangent lines. For one line, the worst X takes exactly the jars whose `a_i / t_i` is above the slope. So only prefixes by ratio matter. For each prefix solve for `k · T`. The powders that are taken fully come first in the order of `b_j / s_j`, and a pointer finds them.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:powders-seeping-into-jars-run]]

The time complexity is O(n log n + m log m) and the extra space is O(n + m).

Common mistake: sorting the jars by size only, or checking the jars one by one.

**A concave cost over sets is worst at the ends of a ratio order.**
