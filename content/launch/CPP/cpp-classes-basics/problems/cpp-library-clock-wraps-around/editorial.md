## Problem

**Which class turns any hours and minutes into a real time of day and answers questions about it?**

```text
Input           Output
2               09:30 09:00 10:15 1410
9 30 9 0 45     23:50 00:10 00:10 20
23 50 0 10 20
```

The first line adds 45 minutes to 09:30. The second time, 09:00, has already passed today, so the wait runs through midnight: 1410 minutes.

## Understand The Problem

- The printed times are always inside one day.
- `later` returns another object, so the first clock still shows its old time.

> **Note:** the driver holds `const` clocks, so every reading method must be marked `const`.

## Coming Up With The Solution

### Example 1: a time typed backwards

Take `-2` hours and `30` minutes. Together that is minus 90 minutes. The remainder by 1440 is still minus 90, so add 1440 to get 1350. That is 22 hours and 30 minutes, so the clock shows 22:30.

**Why this example?** the fix for a negative remainder happens once, in one place.

### Brute force

Keep adding or removing 1440 until the number is in the range. It is correct, but values near a million million need hundreds of millions of steps for one line.

### Optimal

Store one number, the minutes after midnight. The constructor reduces the hours by 24 and the minutes by 1440 first, so nothing overflows, then wraps the sum. A wrapped value is never negative because 1440 is added before the second `%`. The distance to another clock is the same wrap of the difference.

## Writing The Solution

Make one `Clock`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `%` alone, which leaves a negative time for a negative input.

**Let the constructor make every object valid, and no method has to worry again.**
