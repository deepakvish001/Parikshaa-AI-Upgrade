## Problem

**Place supports so that every span is from L to R, at the least cost and then the fewest spans.**

```text
Input       Output
6 2 3       2 2
1 5 2 4 1
```

A support at metre 3 costs 2 and splits 6 metres into two legal spans.

## Understand The Problem

- Both ends are fixed and free.
- A span has a lower and an upper limit.
- The second goal matters only between plans of equal cost.

> **Note:** When L is larger than half of n, only a single span can work, or nothing.

## Coming Up With The Solution

### Example 1: free supports

Take n = 9, L = 2, R = 4 with all costs 0. Spans 4, 4, 1 break the lower limit. Spans 4, 3, 2 work and give 3 spans. Two spans cover at most 8, so 3 is the fewest.

**Why this example?** It shows that the tie rule decides the answer when costs are equal.

### Brute force

Try every subset of inner metres. That is 2 to the power n plans.

### Optimal

The best plan that ends with a support at i extends a best plan ending in the window from i − R to i − L. Compare plans as pairs: cost first, then spans. As i grows, one position enters the window and one may leave. Keep a queue of positions whose pairs increase from front to back. A new position removes every back entry that is not better than it. The front is the answer for this window.

## Writing The Solution

Read the input, call `buildBridge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-supports-within-span-li-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing only the cost. Then a plan with more spans can survive.

**A minimum over a window that only moves forward costs constant time per step with a queue.**
