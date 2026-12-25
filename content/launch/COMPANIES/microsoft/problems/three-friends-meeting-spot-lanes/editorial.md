## Problem

**Find the cell where the three friends can all arrive soonest.**

```text
Input   Output
2 4     1 1 2
1 2 1
A..B
#C..
```

Cell row 1, column 2 needs 1, 2 and 1 steps. B covers 2 steps in one minute, so everyone is there after 1 minute.

## Understand The Problem

- Each friend has their own set of cells that are closed.
- Time is rounded up per friend, and the meeting waits for the slowest.
- Ties go to fewer total steps, then row, then column.

> **Note:** A cyclist sees a lane exactly like a shop.

## Coming Up With The Solution

### Example 1: a short corridor with a fast friend

Take the single row `A...B.C` with speeds 1, 2 and 1. For column 4 the steps are 3, 1 and 3, so the time is 3. Column 5 needs 4, 0 and 2 steps, time 4. Column 3 needs 2, 2 and 4, time 4. So column 4 is the best.

**Why this example?** The fast friend's distance matters less, so the cell moves towards the walkers.

### Brute force

Starting a search from every cell costs about cells squared, which is billions of steps on a 300 by 300 market.

### Optimal

Distances are the same in both directions, so search from the three friends instead. Three searches give every friend's steps to every cell. Each search skips shops, and also lanes when that friend's speed is above 1. Then one pass over the cells computes the time as the largest of the rounded-up values and keeps the smallest tuple of time, total steps and position.

## Writing The Solution

Read the input, call `meetSpot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-friends-meeting-spot-lan-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: comparing exact fractions such as 1.5 and 2.0 when both round to 2 minutes.

**Search from the few starting points, not from the many candidate cells.**
