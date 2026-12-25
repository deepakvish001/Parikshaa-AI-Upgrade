## Problem

**Order the weights 1 to n so that no crate is the average of one crate before it and one crate after it.**

```text
Input   Output
1       1 3 2 4
4
```

In `1 3 2 4` check each middle crate. `3` would need pairs like `2` and `4` on opposite sides, but both stand after it. `2` would need `1` and `3`, both before it.

## Understand The Problem

- The two crates of a bad pair can be far from the middle crate, not only next to it.
- Any fair row is accepted, so there is no smallest or first answer to search for.
- Every weight from 1 to n is used once.

> **Note:** A row that only looks mixed is usually not fair. You need a rule with a reason.

## Coming Up With The Solution

### Example 1: Odd and even for n = 6

The odd weights are `1, 3, 5`; they are `2x-1` for `x = 1, 2, 3`, and the fair row `1 3 2` gives `1 5 3`. The even weights are `2x` for the same row: `2 6 4`. Together: `1 5 3 2 6 4`.

**Why this example?** Six is not a power of two, so the example shows that the same rule works when both halves are of size three.

### Brute force

Place one weight after another and step back when a middle average appears. It checks all earlier crates for each new one, so it needs billions of steps at `n = 100000`, even without stepping back.

### Optimal

A bad triple has `row[i] + row[j]` even, so its two ends are both odd or both even. If all odds come first, an odd and an even end can never be a problem. Inside one group, a fair row stays fair after `x → 2x-1` or `x → 2x`. Removing values from a fair row also keeps it fair. So start from `1` and double until the size is `n`.

## Writing The Solution

Read the input, call `arrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mango-crates-no-middle-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Stopping after one split into odd and even, or using recursion on only one of the two halves.

**When an average must be avoided, split by parity and solve each half the same way.**
