## Problem

**Count the turns of the ring that can match the plan after some presses, and find the fewest presses.**

```text
Input     Output
4 10      1 2
1 5 2 5
7 4 7 3
```

After a turn by 1 the frame reads 5, 2, 5, 1, and the plan is each of these plus 2.

## Understand The Problem

- A turn moves lanterns around but keeps their order on the ring.
- Presses add the same value to every lantern, mod m.
- For a fixed turn the number of presses is fixed by place 0.

> **Note:** There are up to a million possible press counts, so trying each of them with a search is far too slow.

## Coming Up With The Solution

### Example 1: a ring that wraps

Take m = 5, frame 3, 4, 1 and plan 0, 3, 4. The frame differences mod 5 are 1, 2, 2. The plan differences are 3, 1, 1. The ring 1, 2, 2 does not contain 3, 1, 1, so the answer is 0 -1. With plan 3, 0, 1 the differences are 2, 1, 2, found at turn 2, and the presses are (3 − 1) mod 5 = 2.

**Why this example?** The mod shows up in the differences, and a plain subtraction would give a negative number.

### Brute force

For each turn compute the presses from place 0 and check every place. In rings that are nearly all equal this is n² steps.

### Optimal

Adding x to every lantern leaves each difference to the next lantern unchanged mod m. And if all differences match, then one x fits all places. So search the plan's n differences in the frame's differences written twice without the last element, using the prefix function. For each match starting at r, take x = (b[0] − a[r]) mod m.

## Writing The Solution

Read the input, call `lanternTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lantern-ring-match-the-plan-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: searching in the sequence written fully twice, which counts turn 0 again.

**A common added value disappears when you look at differences.**
