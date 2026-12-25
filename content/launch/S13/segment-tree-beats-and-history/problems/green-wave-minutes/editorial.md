## Problem

**For ranges of signals, add up the number of green groups over all minutes so far.**

```text
Input       Output
5 5         8
GGRGY       14
2 4 1 5     10
1 4 2 3 1
2 7 1 5
1 7 3 5 2
2 10 3 5
```

The whole road has 2 waves in each of the first two phases. That gives 8 after 4 minutes and 14 after 7. Signals 3 to 5 always have 1 wave, so 10 minutes give 10.

## Understand The Problem

- The answer is a number of waves multiplied by minutes, summed over all phases.
- A question cuts the road: its first signal starts a wave whenever it is green.

> **Note:** Each event changes many lights, but few pairs of neighbours change their relation.

## Coming Up With The Solution

### Example 1: a turn inside a green group

Take GGG and turn signal 2 by one step at minute 2. The lights are GYG, so 1 wave becomes 2. Signal 2 now differs from signal 1, and signal 3 differs from signal 2. Only these two borders changed. Up to minute 5 the sum is 2 + 6 = 8.

**Why this example?** It shows that a turn touches the starts only at its ends.

### Brute force

Turn and count signal by signal. That is about 200000 · 20000 = 4 billion steps.

### Optimal

Call `i` a start if its colour differs from the colour of `i - 1`. A wave is a green start. Turning `l..r` keeps every start inside and rotates its colour. Only `l` and `r + 1` need a point change. In each block keep the starts of each colour. Write the sum over time as `green · t - debt`. If a start becomes green at `t`, its debt grows by `t`. If it stops being green, the debt falls by `t`. The tag keeps the turn and one debt for each old colour, so a new part must be shifted by the turn that already waits. For the first signal of a question, use its own green time.

## Writing The Solution

Read the input, call `greenWaves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:green-wave-minutes-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: adding a new tag to the waiting one without the shift. The three debts then belong to the wrong colours.

**If an update only renames states, keep one history number for each old name.**
