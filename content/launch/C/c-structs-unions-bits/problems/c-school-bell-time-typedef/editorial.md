## Problem

**How do you name a time type and move a clock forward by any number of minutes?**

```text
Input      Output
8 30 3     09:10
40 20 15   09:30
           09:45
           08:30 09:45
```

The clock starts at 08:30. The three activities end at 09:10, 09:30 and 09:45, and the last line repeats the start beside the final bell.

## Understand The Problem

- `Time` must be a type name on its own, which is what `typedef` provides.
- The function takes a time and gives back a new time, so the start stays as it was.

> **Note:** a length can be many days, so wrapping once is not enough.

## Coming Up With The Solution

### Example 1: past midnight

Take 23:50 and add 80 minutes. Since midnight the clock shows 23 * 60 + 50 = 1430 minutes. Adding 80 gives 1510. The remainder by 1440 is 70, which splits into hour 1 and minute 10, so the bell is at 01:10.

**Why this example?** it needs both the wrap at midnight and a minute part that stays below 60.

### Brute force

Tick the clock one minute at a time, moving the hour when the minute reaches 60. It is correct, but it needs up to 100000000 ticks for 1000 long activities.

### Optimal

Write `typedef struct { int hour; int minute; } Time;` so that `Time` names the type. In the function, change the time into one number of minutes, add `m`, and take the remainder by 1440 to drop whole days. Division by 60 gives the hour and the remainder by 60 the minute. Return the struct. Because the argument is a copy, changing its members inside the function harms nothing.

## Writing The Solution

Read the input, call `add_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: subtracting 60 from the minutes only once; after an activity of 135 minutes the clock shows a minute above 59.

**Keep a clock time in a struct, and do the arithmetic in minutes.**
