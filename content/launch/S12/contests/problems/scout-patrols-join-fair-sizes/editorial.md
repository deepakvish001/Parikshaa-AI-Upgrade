## Problem

**Find the fewest patrols that can remain and the largest patrol that can ever be made.**

```text
Input     Output
4         1 11
1 1 2 7
```

The two 1s make 2, which joins the 2 to make 4, which joins the 7. So one patrol of 11 is possible.

## Understand The Problem

- Only neighbours may join.
- Sizes 4 and 8 may join; sizes 4 and 9 may not.
- The order of the joins is free.

> **Note:** A patrol always holds a stretch of the original row, and its size is the sum of that stretch.

## Coming Up With The Solution

### Example 1: a join that blocks the row

Take 2 1 1. Joining 2 and 1 gives 3 and 1, which is stuck with 2 patrols. Joining 1 and 1 first gives 2 and 2, and then 4. So the fewest is 1.

**Why this example?** A greedy order can fail, so every order has to be covered.

### Brute force

Try every possible join from every row. The number of rows doubles with each new patrol.

### Optimal

The last join of a stretch unites a left part and a right part that were each one patrol. So a stretch works if some split has both parts working and balanced sums. With total `T`, the left sum lies from `T / 3` to `2T / 3`. Solve stretches from short to long. Then a second pass over prefixes picks the fewest working stretches that cover the row.

## Writing The Solution

Read the input, call `fewestPatrols`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scout-patrols-join-fair-sizes-run]]

The time complexity is O(n^3) simple, or O(n^2 log n) with bitmasks and the extra space is O(n^2).

Common mistake: joining whatever pair is allowed first and never going back.

**When the order of merges matters, ask which stretches can end as one.**
