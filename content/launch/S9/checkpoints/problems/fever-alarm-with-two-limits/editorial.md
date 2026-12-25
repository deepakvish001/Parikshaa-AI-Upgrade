## Problem

**Follow the alarm through the readings and report how many times it rang and for how long at most.**

```text
Input                            Output
7 1000 980                       2 3
975 1002 990 1010 978 1005 985
```

It rings for 1002, 990 and 1010, then for 1005 and 985, so there are two episodes and the longer has 3 readings.

## Understand The Problem

- The alarm has memory: between the limits it keeps its old state.
- A reading equal to `high` turns it on, and equal to `low` turns it off.
- An episode can still be open at the last reading.

> **Note:** The same reading can ring or not, depending on what happened before it.

## Coming Up With The Solution

### Example 1: a slow fall

With `high = 50` and `low = 40`, take 45, 52, 46, 40, 45. The first 45 is silent. 52 turns the alarm on, 46 keeps it on, 40 turns it off, and the last 45 is silent. One episode of 2 readings.

**Why this example?** The value 45 appears twice and is silent both times, while 46 rings.

### Brute force

For each reading, search backwards for the latest reading at a limit. This is quadratic.

### Optimal

Keep a flag `on` and the current run length. At each reading, first change the flag if a limit is reached, then count the reading if the flag is on, or reset the run. Each time the flag goes from off to on, one more episode starts.

## Writing The Solution

Read the input, call `watchAlarm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fever-alarm-with-two-limits-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: updating the longest run only when the alarm turns off.

**A problem with two limits is a small state machine: decide the new state first, then count.**
