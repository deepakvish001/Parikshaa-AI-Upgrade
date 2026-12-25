## Problem

**After every reading, how far apart are the highest and lowest values of the last w seconds?**

```text
Input   Output
4 3     0
1 10    3
2 13    4
3 9     4
4 11
```

At second 3 the window holds 10, 13 and 9, so the spread is 4. At second 4 the value 10 is too old, and 13 minus 9 is still 4.

## Understand The Problem

- The window is measured in seconds, not in number of readings.
- A jump in time may remove many readings in one step.

> **Note:** the spread can be 4000 million, more than an `int` holds.

## Coming Up With The Solution

### Example 1: a reading that can never matter

Take `w = 10` and values 5, then 8. When 8 arrives, 5 is older and lower: as long as 5 is in the window, 8 is too. So 5 leaves the deque of highest values. It stays in the deque of lowest values, where it is the best.

**Why this example?** this is why each deque can throw readings away for good.

### Brute force

Keep the window and search it after every reading. A window of 80000 readings gives billions of steps.

### Optimal

Keep two deques of readings. In `high` the values fall from head to tail; in `low` they rise. For a new reading, poll from the tail every reading it beats, then offer it at the tail. Then poll from the head, in a `while` loop, readings whose second is at most `t - w`; the new one is never removed, since `w` is at least 1. The heads are now the highest and lowest. Each reading is added and removed at most once per deque, so the whole run is linear.

## Writing The Solution

Make one `Monitor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `if` to expire old readings. After a long silence several are old, and one of them stays behind.

**A value that is older and weaker will never win, so drop it from the tail.**
