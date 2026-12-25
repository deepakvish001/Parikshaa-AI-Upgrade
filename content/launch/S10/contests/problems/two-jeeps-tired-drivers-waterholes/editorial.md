## Problem

**Serve the waterholes in order with two jeeps, at most `d` days in a row each, with the least driving.**

```text
Input      Output
4 2 0 10   4
1 9 2 8
```

The jeeps simply stay at the two ends and take turns, for a total of 4.

## Understand The Problem

- The order of days is fixed.
- Only the chosen jeep moves, and it stays where it arrives.
- The limit is on days in a row, not on the total for a jeep.

> **Note:** A state with both positions and the streak is far too big, so look only at the moments of change.

## Coming Up With The Solution

### Example 1: a short block and then a swap

Suppose the jeeps swap after day 3 and again after day 5. After day 3 the idle jeep waits at `a_3`. One jeep then drives days 4 and 5, costing `|a_5 - a_4|` after reaching `a_4`, and on day 6 the other jeep leaves from `a_3` for `a_6`.

**Why this example?** It shows that the next swap only needs where the idle jeep waits, which is `a_3`.

### Brute force

Try `2^n` choices. A DP over swap days that looks back one by one is `O(n · d)`, up to billions.

### Optimal

Let `F[i]` be the cheapest cost when days `i` and `i + 1` use different jeeps, counting the drive to `a_{i+1}`. From `F[j]` with `i - j ≤ d`, one jeep drives the chain from `j+1` to `i` (a difference of prefix sums) and the other goes from `a_j` to `a_{i+1}`. Split the absolute value by whether `a_j ≤ a_{i+1}`, and keep two minimum trees ordered by `a_j`, removing days that are too old. Treat the first block apart, because there the idle jeep is at `s` or `t`.

## Writing The Solution

Read the input, call `leastDriving`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-jeeps-tired-drivers-waterh-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sending the nearer jeep, or forgetting that the first jeep may be either one.

**Store the DP only where the choice changes; then the forgotten jeep's place is known.**
