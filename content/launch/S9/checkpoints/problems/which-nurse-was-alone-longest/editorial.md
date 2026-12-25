## Problem

**For every nurse count the minutes when she is the only one on duty, and report the largest total.**

```text
Input   Output
4       3 6
0 10
5 8
12 20
7 14
```

Nurse 3 works alone from 14 to 20, which is 6 minutes, more than the 5 of nurse 1 and the 2 of nurse 4.

## Understand The Problem

- A shift includes its start minute and not its end minute.
- Alone time of one nurse can come in several pieces.
- Times go up to a billion, so minutes cannot be listed one by one.

> **Note:** Nothing changes between two neighbouring start or end times, so only those gaps matter.

## Coming Up With The Solution

### Example 1: a nurse in the middle

Shifts (0, 6), (2, 4) and (5, 9). Nurse 1 is alone from 0 to 2 and from 4 to 5, that is 3 minutes. Nurse 3 is alone from 6 to 9, also 3. Nurse 1 wins the tie.

**Why this example?** It has alone time in two pieces and a tie.

### Brute force

For every gap, look through all nurses. With 100000 nurses this is far too slow.

### Optimal

Make two events for each shift and sort them by time. Walk through them. Before handling an event, the gap since the previous one belongs to a single nurse if the count is 1. The XOR of the numbers on duty then equals her number, because adding and removing a number both apply the same XOR. Events at the same minute create gaps of length 0, so their order does not matter.

## Writing The Solution

Read the input, call `loneliest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-nurse-was-alone-longest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: looking only at the neighbouring shifts in start order, which misses long ones.

**Sweep the events, and use XOR to name the single active one without a set.**
