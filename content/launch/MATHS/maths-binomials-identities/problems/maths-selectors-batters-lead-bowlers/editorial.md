## Problem

**Count squads with a fixed gap between batters and bowlers, and the batters inside all of them.**

```text
Input    Output
4        6 6
2 2 0    6 9
3 1 1    10 8
2 3 -1   0 0
1 1 2
```

In the first question the squads with 0, 1 and 2 of each are 1, 4 and 1, so 6 squads and 6 caps.

## Understand The Problem

- The squad size is free; only the difference is fixed.
- People are different, so different sets are different squads.
- A gap larger than `a` or smaller than `−b` gives nothing.

> **Note:** Vandermonde's identity says that `C(a,0)·C(b,m) + C(a,1)·C(b,m−1) + ... = C(a+b, m)`: choosing m people from two groups.

## Coming Up With The Solution

### Example 1: choosing from two rows

From 2 girls and 3 boys pick 2 people: 0 girls gives 3 ways, 1 gives 2·3 = 6, 2 gives 1. The total is 10, which is `C(5, 2)`.

**Why this example?** Every pair falls into exactly one of the three cases, so the sum is just the number of pairs.

### Brute force

Loop over the number of batters in each question. 20000 questions times 200000 is 4 billion.

### Optimal

With `x` batters there are `x − d` bowlers, and `C(b, x−d) = C(b, b−x+d)`. The two lower numbers add to `b + d`, so the sum is `C(a+b, b+d)`. For caps, `x·C(a,x) = a·C(a−1,x−1)`, and the same merging gives `a·C(a+b−1, b+d−1)`.

## Writing The Solution

Read the input, call `squadCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-selectors-batters-lead-b-run]]

The time complexity is O(N + q), N is the largest a + b and the extra space is O(N).

Common mistake: writing `C(a+b, b−d)`, which counts the mirrored gap.

**Flip one side of the choice and two binomials become one.**
