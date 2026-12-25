## Problem

**Count the acts that finish before or at the bell.**

```text
Input       Output
5 20        3
5 7 6 6 1
```

The acts end at minutes 5, 12, 18, 24 and so on. The bell is at 20, so only the first three are completed.

## Understand The Problem

- `n` is the number of acts and `T` is the time of the bell.
- The numbers on the second line are the lengths, in show order.
- An act that ends exactly at T counts.

> **Note:** After one act fails to fit, no later act is counted, even a very short one.

## Coming Up With The Solution

### Example 1: a ten minute slot

Take T = 10 and acts 4, 3, 5 and 1. The first ends at 4 and the second at 7. The third would end at 12, so the show stops. The answer is 2, although the last act is only 1 minute long.

**Why this example?** The short act at the end is a trap for a program that skips instead of stopping.

### Brute force

For each possible count k, add the first k acts again and check the sum. The sums are repeated many times, about half a million additions for 1000 acts.

### Optimal

Keep the minutes used so far. Read the next act. If used plus its length is more than T, leave the loop with `break`. Otherwise add it to used and add one to the count. Print the count.

## Writing The Solution

Read the input, call `actsBeforeBell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:talent-show-acts-before-bell-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `continue` in place of `break`, so a later short act sneaks in.

**When the order is fixed, the first failure ends the count.**
