## Problem

**Change the settings so that they never drop to the east or downwards, at the least total cost.**

```text
Input   Output
2 3     7
1 4 3
1 1 4
3 3 1
2 2 3
```

On level 1 the 4 is followed by a 3 and stands above a 1. Moving alarm 2 to 3 on both levels costs 3 and 4, together 7.

## Understand The Problem

- A setting may go up or down, and each unit has its price.
- Both rules act at once, so levels and columns cannot be repaired one after the other.
- The cost can reach about 8 · 10^12.

> **Note:** A cheapest answer that uses only old settings always exists.

## Coming Up With The Solution

### Example 1: one level of three alarms

Take 5, 1, 2 with cost 1 each. The old values are 1, 2, 5. First allow only 2 and 5: "none high" leaves one alarm, the 5, on the wrong side, and "all high" leaves two. So all three end at 2 or less. Then allow only 1 and 2: "all high" leaves only the 1 wrong. All end at 2, and the cost is 3 + 1 + 0 = 4.

**Why this example?** Each round only asks on which side an alarm ends, not where exactly.

### Brute force

Trying all settings is exponential. A separate cut for each of 80000 values over 80000 alarms takes over 6 · 10^9 steps.

### Optimal

Take the middle pair of neighbouring old values as the only two choices. A cheapest two-value answer also tells on which side of the pair each final setting may lie. The low alarms are a first part of each level, never longer than on the level above. Go from the last level up, add the costs of the wrong side for each cut, and keep a running minimum of the level below. Then solve the low alarms with the smaller half of the values and the high ones with the larger half. Each alarm is in one group per round, and there are about 17 rounds.

## Writing The Solution

Read the input, call `leastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gas-alarm-wall-settings-run]]

The time complexity is O(rc · log(rc)) and the extra space is O(rc).

Common mistake: choosing the cut of each level alone; the levels below may then pay a lot.

**If two neighbouring values tell the side, search all answers at once.**
