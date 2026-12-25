## Problem

**Choose new positions with every neighbouring gap in its range, with the smallest total movement.**

```text
Input       Output
4           10
5 6 20 21
4 6
4 6
1 2
```

The first gap forces kennel 2 at least 4 right of kennel 1, while their old spots differ by 1. The cheapest total is 10.

## Understand The Problem

- `x_i` is where kennel `i` is now, and `[lo_i, hi_i]` limits the gap to the next one.
- Only the new positions are chosen, and they may be negative.
- With one kennel the cost is 0.

> **Note:** Every gap has its own range, so positions cannot simply be shifted to make all gaps equal to zero.

## Coming Up With The Solution

### Example 1: two kennels that want the same spot

Take x = 4, 4, 4 with both gaps in [2, 3]. Kennel 2 should stay at 4, so kennel 1 goes to 2 and kennel 3 to 6. The cost is 2 + 0 + 2 = 4. Placing kennel 1 at 4 would give 0 + 2 + 4 = 6.

**Why this example?** It shows that the first kennel must move although it could have stayed, so no left-to-right choice is safe.

### Brute force

Some best answer glues every kennel to an old spot through smallest or largest gaps. Listing all such positions is correct, but their number grows like 2^n, so it only works for a dozen kennels.

### Optimal

f(p), the best cost with the current kennel at p, is convex. The next function is the minimum of f over [p - hi, p - lo]: the falling part moves right by lo, the rising part by hi, and a flat bottom lies between. Keep the breakpoints of the falling part in a max-heap and of the rising part in a min-heap, each with one shared shift. Then add |p - x|: if x is left of the flat part, the cost grows by the distance, x enters the left heap twice and its top moves to the right heap. The mirror case is the same, and inside the flat part x enters both once.

## Writing The Solution

Read the input, call `minShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:recovery-kennels-gap-limits-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: shifting every stored breakpoint one by one, which is quadratic.

**A sliding-window minimum of a convex function only moves its two sides apart.**
