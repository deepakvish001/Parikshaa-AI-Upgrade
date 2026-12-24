## Problem

**Simulate two checks a day, most urgent first, and add urgency times day.**

```text
Input         Output
6             61
2 3 5 9 1 4
1 1 2 2 3
```

Day 2 takes stations 3 and 2 because they opened after day 1. Station 4 opens only after station 2 is checked, so it waits for day 3.

## Understand The Problem

- A station opens the day after its parent is checked.
- Two checks a day, or one if only one is open.
- Ties go to the smaller number.

> **Note:** The answer can be larger than a 32-bit integer.

## Coming Up With The Solution

### Example 1: a junction with two branches

Take urgency 5, 1, 2, 9 where stations 2 and 3 hang from 1 and station 4 from 3. Day 1 costs 5. Day 2 checks 3 and 2 for 4 and 2. Day 3 checks station 4 for 27. The total is 38.

**Why this example?** The most urgent station is deep, so it cannot be taken early.

### Brute force

Each day look at every station to find the open ones. A long line needs 100000 days, and each day costs 100000 looks.

### Optimal

The open stations change only by removing the checked ones and adding their children. A heap ordered by urgency and number gives the next pick at once. Pop up to two, add their cost, and only then push their children.

## Writing The Solution

Read the input, call `waitingCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-two-urgent-stations-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: pushing children right after the first pick, so a child is checked on the same day.

**Release new work only after the day ends.**
