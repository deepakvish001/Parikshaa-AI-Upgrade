## Problem

**For every tractor, count the job lengths from `1` to `H` for which it is booked.**

```text
Input    Output
3 10     3 7 0
0 50
100 20
400 5
```

The costs are `50h`, `100 + 20h` and `400 + 5h`. The second beats the first from 4 hours, so tractor 1 gets 3 lengths. The third beats the second only from 20 hours, so tractor 2 gets the other 7.

## Understand The Problem

- Each tractor is a line: the fee is its height at 0 and the rate is its slope.
- Only whole numbers `h` count, so a crossing at 3.33 means the change is at 4.
- At an exact crossing the flatter line wins the tie.

> **Note:** A tractor can be the best of no length at all, even when it is the best somewhere between two whole numbers.

## Coming Up With The Solution

### Example 1: a tractor that wins one single length

Take `0 + 10h`, `24 + 5h` and `50 + 0h`. The second beats the first from `ceil(24/5) = 5`. The third beats the second from `ceil(26/5) = 6`. So the second wins only length 5.

**Why this example?** Its block has size one. With fee 25 instead of 24, both changes fall on 5 and the block would be empty.

### Brute force

Try every length and every tractor. `H` can be 10^12, so this never finishes. Comparing every pair of tractors is better, but 40000 tractors still give more than a billion checks.

### Optimal

A flatter line that once becomes cheaper stays cheaper for all longer jobs. So from high rate to low rate the winners take blocks from left to right. Keep a stack of winners with their first length. For a new tractor find the first length where it is not worse than the top one. If that is not after the top's start, the top has an empty block: pop it and repeat. Skip tractors whose rate equals the top's, as they are never better. A new start beyond `H` is not pushed. The block sizes are the gaps between starts.

## Writing The Solution

Read the input, call `hoursWon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tractor-wins-how-many-job-hour-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using a plain integer division. It rounds towards zero or down, and the change needs the rounding up.

**Turn the envelope into blocks of integers, and every tie becomes a question of floor or ceil.**
