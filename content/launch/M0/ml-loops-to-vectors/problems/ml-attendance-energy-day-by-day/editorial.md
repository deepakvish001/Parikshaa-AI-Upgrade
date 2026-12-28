## Problem

**Show what each child's meter reads every evening, when it can never leave 0 to `cap`.**

```text
Input    Output
1        0.0 10.0
4 2 10   3.0 8.0
5 9      7.0 9.0
-8 4     10.0 6.0
3 -2
4 1
6 -3
```

Child 0 falls to -3 on the first day, which shows as 0. The next day starts from 0, not from -3, so the meter reads 3.

## Understand The Problem

- Days depend on each other: today starts from yesterday's meter.
- Children do not depend on each other.
- Points that are cut off never come back.

> **Note:** Step-by-step states like this are also how recurrent networks and simulations run.

## Coming Up With The Solution

### Example 1: a full meter

Cap 10, start 9, changes +5 and -4. Evening 1: 14 is cut to 10. Evening 2: 10 - 4 = 6. Adding first gives 9 + 5 - 4 = 10, which is wrong by the 4 points that were cut.

**Why this example?** One cut is enough to make the two methods differ for all later days.

### Brute force

One child at a time, one day at a time. It is right, but with 20000 children it runs the slow Python step for each of them.

### Optimal

Ask for each axis: does a step need the one before? For days yes, so loop there. For children no, so one array step does the whole row: add the changes, then cut on both sides. Store the row and go on from it.

## Writing The Solution

Read the input, call `energy_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * n) and the extra space is O(T * n).

Common mistake: Running sum first, cutting after. The running sum remembers points that the meter has lost.

**Loop over the axis that has a memory, and vectorise the others.**
