## Problem

**Find the fewest square slabs whose areas add up to exactly `n`.**

```text
Input   Output
6       3
```

With area 6 the slabs 4, 1 and 1 work. No pair of squares gives 6 and 6 is not a square, so 3 is the fewest.

## Understand The Problem

- A slab with side `s` covers `s*s` square feet.
- Any size may be used many times.
- Only the total area counts, not how the slabs lie on the floor.

> **Note:** This is the coin change problem where the coins are the square numbers.

## Coming Up With The Solution

### Example 1: the greedy trap

Take area 12. Taking the biggest slab, 9, leaves 3, which needs three slabs of 1, so four slabs in all. Taking 4 three times gives 12 with only three slabs. So the biggest slab first is not safe.

**Why this example?** It shows that every slab size must be tried for the last place, not only the largest.

### Brute force

Try each fitting slab first and solve the rest the same way, with no memory. The same smaller areas are solved again and again, so for an area of 50000 the calls never finish.

### Optimal

Call `best[m]` the fewest slabs for area `m`. Some slab is the last one, say with side `s`; the rest is a best answer for `m - s*s`. So `best[m]` is 1 plus the smallest `best[m - s*s]`. Fill from 1 to `n`. Each area looks at about `√m` slabs, under 10000000 steps in all.

## Writing The Solution

Read the input, call `minSlabs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-perfect-squares-run]]

The time complexity is O(n · √n) and the extra space is O(n).

Common mistake: choosing the largest square again and again, which gives 4 for area 12 instead of 3.

**When a greedy choice can be wrong, try every last step and reuse the smaller answers.**
