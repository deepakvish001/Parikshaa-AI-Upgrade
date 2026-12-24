## Problem

**Count the employees who earn at least the average of all the bosses above them.**

```text
Input               Output
6                   5
50 60 40 55 70 50
```

The head counts, then 60 and 70. The 40 is below 50. The 55 equals the average 55, and the 50 under 40 is above the average 45. That is 5.

## Understand The Problem

- Each number is one salary, and `-1` means no person there.
- Only the people on the way down from the head are bosses.
- The average is not rounded.

> **Note:** The average of the bosses can be lower than the direct boss's salary.

## Coming Up With The Solution

### Example 1: a half in the average

Take `3 6 -1 4`. The head 3 counts. 6 is above 3, so it counts. The bosses of 4 are 3 and 6 with average 4.5, and 4 is below that, so it does not count. The answer is 2.

**Why this example?** The average is not a whole number here, so rounding it down would give the wrong answer.

### Brute force

From every employee walk up to the head, adding the salaries and counting the people. In a chain of 100000 employees this is about 5 billion steps, far too slow.

### Optimal

The path to a child is the path to its parent plus the parent. So carry two numbers down, the sum of the salaries above and how many people that is. Compare salary times people with the sum, which needs no division. Then hand the updated pair to both children. A stack of your own keeps a long chain safe.

## Writing The Solution

Read the input, call `countFair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:salary-not-below-boss-average-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing with whole numbers, which rounds the average down.

**Compare by multiplying, not by dividing.**
