## Problem

**Count the sets of k seats on a circle whose gaps all lie between a and b.**

```text
Input     Output
7 3 0 2   14
```

The gaps add up to 4 and none may exceed 2, which leaves 6 gap lists; times 7 seats over 3 marshals gives 14.

## Understand The Problem

- A set of seats is decided by one marshal's seat and the list of gaps after it.
- The `k` gaps always add up to `n − k`.
- Each set has `k` marshals, so it is met `k` times this way.

> **Note:** Take `a` out of every gap first. What is left is a sum `n − k(a+1)` split into parts from 0 to `b − a`.

## Coming Up With The Solution

### Example 1: a small round table

Take 8 seats, 2 marshals, gaps from 2 to 4. The gaps add up to 6, so the lists are (2,4), (3,3) and (4,2). That is 3 lists. Times 8 starting seats gives 24, and each set was met twice, so there are 12 sets: 8 with distance 3 and 4 with distance 4.

**Why this example?** The set with two equal gaps looks special, yet the double counting still works.

### Brute force

Try every set of k seats and check the gaps. With a million seats the number of sets is astronomically large.

### Optimal

Count pairs made of a valid set and one of its marshals. Choosing the marshal's seat first gives `n` choices, then any valid gap list. So the answer is `n · ways / k`. For `ways`, write each gap as `a + x` with `0 ≤ x ≤ b − a`. If `j` chosen gaps are forced to be too big, subtract `b − a + 1` from each and use stars and bars. Alternate the signs over `j`. Precompute factorials and divide by `k` with a modular inverse.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-hall-marshal-seats-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing the remainder by `k` as an ordinary integer. After the modulo the value is usually not a multiple of `k`.

**On a circle, count with one marked object and then divide by the number of marks.**
