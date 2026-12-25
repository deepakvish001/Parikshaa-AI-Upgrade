## Problem

**Choose which calls to accept, in order, to earn the most after travel cost.**

```text
Input   Output
4 2 5   17
3 10
6 8
1 4
8 9
```

With up cost 2, taking poles 3, 6 and 8 earns 27 and costs 10, so 17.

## Understand The Problem

- The calls you accept keep their order.
- Travel is paid only between two accepted calls.
- Going up and going down have different prices.

> **Note:** Taking a call changes where you stand, so a call that pays well may not be worth it.

## Coming Up With The Solution

### Example 1: one far call between two near ones

With u = d = 1, take calls (10, 50), (90, 20), (11, 50). Taking all gives 120 - 80 - 79 = -39. Skipping the middle one gives 100 - 1 = 99.

**Why this example?** It shows that refusing a call with good pay can be right.

### Brute force

For each call try every earlier accepted call as the previous one. With 50000 calls that is about 1.25 billion pairs.

### Optimal

Let `best[i]` be the earning of the best chain ending at call `i`. From a pole `y ≤ x` it gives `best[j] + u·y - u·x`, and from `y > x` it gives `best[j] - d·y + d·x`. The part with `j` does not depend on `x`, so store it in a Fenwick tree that keeps maximums over pole numbers. One tree is asked for poles up to `x`, the other, with poles reversed, for poles from `x` up. Add the pay to the best of the two and 0.

## Writing The Solution

Read the input, call `bestEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lineman-calls-best-earnings-run]]

The time complexity is O(n log X), X is the largest pole number and the extra space is O(X).

Common mistake: forgetting the choice to start fresh, which forces a bad earlier call into the chain.

**Split an absolute distance into two directions, and each becomes a prefix maximum.**
