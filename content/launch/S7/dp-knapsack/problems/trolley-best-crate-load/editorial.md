## Problem

**Choose crates of total weight at most `W` so that the total price is the largest.**

```text
Input   Output
4 7     90
5 60
3 40
4 50
2 15
```

The crates of 3 kg and 4 kg use exactly 7 kg and bring 90 rupees. No other set that fits brings more.

## Understand The Problem

- Every crate is used at most once.
- The load may stay below `W`; it does not have to be full.
- If nothing fits, the answer is 0.

> **Note:** There are up to 100 crates, so trying every set of crates is impossible. The limit `W` is small, and that is what we use.

## Coming Up With The Solution

### Example 1: three crates and a limit of 6 kg

Take crates (4 kg, 9), (3 kg, 7) and (3 kg, 6). Start with 0 for every limit. After the first crate, limits 4 to 6 hold 9. After the second, limit 3 holds 7 and limits 4 to 6 still hold 9. After the third, limit 6 holds 7 + 6 = 13.

**Why this example?** The crate with the largest price is not in the answer here, so picking it first fails.

### Brute force

Try all sets of crates and keep the best one that fits. With 100 crates there are about 10^30 sets.

### Optimal

Let `best[room]` be the largest price with total weight at most `room`, using the crates seen so far. For a new crate of weight `w` and price `p`, the choice is to skip it, giving `best[room]`, or take it, giving `best[room - w] + p`. One array is enough if `room` runs from `W` down to `w`, because `best[room - w]` still holds the value from before this crate.

## Writing The Solution

Read the input, call `bestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-best-crate-load-run]]

The time complexity is O(n · W) and the extra space is O(W).

Common mistake: running `room` from `w` up to `W`. Then the value just written for this crate is read again, and the crate is loaded twice.

**For each item at most once, run the capacity loop downwards.**
