## Problem

**Choose the sides of the free passengers so that the largest tilt during boarding is as small as possible.**

```text
Input   Output
?L?     1
```

In `?L?` the sides right, left, left give balances -1, 0, 1, so the largest tilt is 1. Less is impossible because someone always boards first.

## Understand The Problem

- The balance is left minus right.
- The tilt counts after every passenger, not only at the end.
- All choices are made with the whole string known.

> **Note:** Giving each free passenger to the lighter side is not enough, because a later run of one letter may need the balance to lean the other way first.

## Coming Up With The Solution

### Example 1: free seats before a run

Take `??RRR`. If the two free passengers balance each other, the tilt reaches 3. If both sit on the left, the balance goes 1, 2, 1, 0, -1 and the largest tilt is 2.

**Why this example?** It shows that the best early choice depends on what comes later.

### Brute force

Try both sides for every `?` and measure the tilt. With many free passengers the number of ways doubles again and again.

### Optimal

If a limit `D` can be kept, any larger limit can too, so binary search `D`. For a fixed `D`, store the smallest and largest balance still possible. All balances in between with the same parity are possible as well. An `L` adds 1 to both ends, an `R` takes 1 away, a `?` lowers the low end and raises the high end. If an end leaves `[-D, D]`, move it inward by 2, not by 1. If the ends cross, `D` is too small.

## Writing The Solution

Read the input, call `smallestTilt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:aircraft-trim-free-seat-choice-run]]

The time complexity is O(n log n) and the extra space is O(1).

Common mistake: clamping the ends to `D` and `-D` without looking at parity.

**With steps of plus or minus one, the reachable values keep one parity, so a range is enough.**
