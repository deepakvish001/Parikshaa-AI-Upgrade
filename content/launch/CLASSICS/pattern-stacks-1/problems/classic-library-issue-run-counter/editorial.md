## Problem

**After each new number, return how many days in a row, ending today, had a number at most today's.**

```text
Input     Output
4         1 1 2 4
5 3 4 6
```

The numbers are 5, 3, 4, 6. Days 1 and 2 have run 1. Day 3 reaches back over the 3. Day 4 is larger than every day before it, so its run is 4.

## Understand The Problem

- The run always includes today, so it is at least 1.
- Equal numbers belong to the run.
- Each answer is needed at once, so we cannot look at later days.

> **Note:** A day that is not bigger than a newer day can never stop a future run. We may forget it, after taking over its run.

## Coming Up With The Solution

### Example 1: a dip and a recovery

Take 7, 2, 2, 5. The 7 is stored with run 1. The first 2 is stored with run 1. The second 2 removes the first and gets run 2. The 5 removes that entry, adds 2 and gets run 3. It stops at the 7.

**Why this example?** It has a tie, a jump over stored days, and a bigger day that ends the run.

### Brute force

Keep all numbers and walk back from today while they are not larger. When the numbers keep rising, each day walks to the start, about 5 billion steps for 100000 days.

### Optimal

Keep a stack of days with their runs, numbers strictly falling from bottom to top. For a new day, start with run 1. While the top is not bigger, pop it and add its run. Push the new day. Each day enters and leaves once, so all calls together cost O(n). An interviewer may next ask for the previous greater element, which is the same stack.

## Writing The Solution

Read the input, call `addDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-issue-run-coun-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: popping only smaller numbers. Then an equal day stays and cuts the run short.

**Whoever can never matter again leaves the stack, and hands over its count.**
