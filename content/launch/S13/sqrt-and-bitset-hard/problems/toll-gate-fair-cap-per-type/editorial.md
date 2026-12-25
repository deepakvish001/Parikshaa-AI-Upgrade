## Problem

**For each plan, find the largest common cap that keeps the total at most `k`, and that total.**

```text
Input         Output
6 4           1 3
2 5 2 5 2 4   1 2
1 6 4         2 4
2 5 3         1 3
1 5 4
2 6 3
```

The counts in plan 1 are 3, 2 and 1. Caps 1, 2 and 3 send 3, 5 and 6 vehicles. With room for 4, the cap is 1.

## Understand The Problem

- A type sends `min(f, c)` vehicles.
- Room may stay unused; the next cap would need more.
- If all vehicles fit, the cap is the largest count.

> **Note:** The caps are the same for all types of a plan, but plans do not touch each other.

## Coming Up With The Solution

### Example 1: a step at a time

Let the counts be 4, 4 and 1, and k = 6. Cap 1 sends 3 vehicles. For cap 2 there are two types with at least 2 vehicles, so 2 more go, 5 in all. Cap 3 needs 2 more again, 7 in all, which is too many. The answer is cap 2 with 5 vehicles.

**Why this example?** Each step of the cap adds the number of types that still have vehicles.

### Brute force

Count each plan from scratch: 36000 plans of up to 40000 vehicles are over a billion steps.

### Optimal

Let `g(c)` be the number of types with at least `c` vehicles. The total for cap `c` is `g(1) + ... + g(c)`. When a type goes from `f - 1` to `f` vehicles, only `g(f)` changes. So sort the plans by the block of `l`, then by `r`, and move the window step by step, with O(1) a step. Also keep sums of `g` over blocks of 200 caps. For a plan, skip whole blocks while they fit, then go cap by cap.

## Writing The Solution

Read the input, call `fairCaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toll-gate-fair-cap-per-type-run]]

The time complexity is O(n · sqrt(q) + q · sqrt(n)) and the extra space is O(n + q).

Common mistake: forgetting that a skipped block may reach past the largest count.

**Many moves, few questions: make the move O(1) and the question O(sqrt n).**
