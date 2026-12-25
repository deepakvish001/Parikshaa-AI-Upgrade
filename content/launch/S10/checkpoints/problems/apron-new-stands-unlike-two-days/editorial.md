## Problem

**Count the new parking plans in which no aircraft gets a stand of the last two days.**

```text
Input     Output
4         4
1 2 3 4
2 1 4 3
```

In sample 1 aircraft 1 and 2 must use stands 3 and 4, and aircraft 3 and 4 must use stands 1 and 2. Each pair has 2 ways, so there are 4 plans.

## Understand The Problem

- Each aircraft forbids one or two stands, and each stand is forbidden for one or two aircraft.
- The answer is taken modulo `998244353`.
- With one aircraft the answer is 0.

> **Note:** `y` and `z` are permutations, which is what keeps the forbidden pairs so simple.

## Coming Up With The Solution

### Example 1: three aircraft that never moved

Let all three aircraft have used their own stands on both days. The forbidden pairs are three separate edges, so r = 1, 3, 3, 1. The sum is 6 - 3·2 + 3·1 - 1 = 2, the two plans where all aircraft move.

**Why this example?** A repeated stand is one forbidden pair, not two.

### Brute force

Try all `n!` plans and check each. Even 12 aircraft give 479 million plans.

### Optimal

By inclusion-exclusion the answer is the sum over `k` of `(-1)^k r_k (n-k)!`, where `r_k` counts the ways to pick `k` forbidden pairs with no aircraft or stand twice. In the graph of aircraft and stands every point has degree one or two, so it splits into single edges and even cycles. A cycle of `2L` edges (L at least 2) gives `C(2L-k, k) + C(2L-k-1, k-1)` picks of `k` pairs. A single edge gives 1 and 1. Find the cycles by following `i` to the aircraft whose older stand is `y_i`, then merge the lists like a knapsack. The total work is O(n²).

## Writing The Solution

Read the input, call `todayPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apron-new-stands-unlike-two-da-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: Using the cycle formula for a single edge, or the path formula for a cycle.

**For "not in these places", count the ways to break k rules and alternate the signs.**
