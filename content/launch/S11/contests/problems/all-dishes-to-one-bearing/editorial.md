## Problem

**Choose a notch and turn all dishes to it with the least energy.**

```text
Input      Output
3 12 2 1   4
1 2 4
```

At notch 2 the two other dishes pay 2 each, so the total is 4. Notch 4 would cost 10.

## Understand The Problem

- A dish that is `d` notches behind the meeting notch pays `min(p·d, q·(M - d))`.
- It goes forward while `d` is at most `floor(q·M/(p+q))`.
- The meeting notch may be any of the `M`, but `M` is far too large to try all.

> **Note:** With different prices, the split of the circle is not at one half.

## Coming Up With The Solution

### Example 1: meeting across zero

Take M = 20, p = 1, q = 1 and dishes at 18, 19 and 3. At notch 19 the costs are 1, 0 and 4, total 5. At notch 18 they are 0, 1 and 5, total 6. At notch 3 they are 5, 4 and 0, total 9.

**Why this example?** The best meeting notch is found only if paths may cross notch 0.

### Brute force

Try every notch and add all dishes. That is up to 10^9 times 80000 steps. Even trying only dish notches this way needs 6.4 billion.

### Optimal

As the meeting notch moves, each dish cost rises or falls in straight lines. It bends upwards only at the dish itself; at the split point it bends downwards. So a minimum is found at a dish notch. Sort the notches and append each plus `M`. For `x = a[k] + M`, the dishes in `(x - M, x]` are everyone once. Those at distance at most the split go forward, the rest backward. Both are blocks, their edges only move right, and prefix sums give the cost of each block at once.

## Writing The Solution

Read the input, call `leastEnergy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:all-dishes-to-one-bearing-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sending each dish the shorter way, not the cheaper way.

**A sum of pieces with downward bends between upward ones has its minimum at an upward bend.**
