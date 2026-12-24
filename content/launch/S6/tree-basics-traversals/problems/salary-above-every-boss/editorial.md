## Problem

**Count the employees who earn at least as much as every boss above them.**

```text
Input               Output
6                   4
50 60 40 55 70 50
```

The head 50 counts. 60 counts, and 70 under it too, but 55 does not. 40 does not, and the 50 under 40 counts because it equals the head.

## Understand The Problem

- Each number is a salary, and `-1` means nobody there.
- Bosses above are only those on the path from the head.
- People in other branches do not matter.

> **Note:** Beating the direct boss is not enough. A boss higher up may earn more.

## Coming Up With The Solution

### Example 1: a dip and a rise

Take `8 5 9 7`. The head 8 counts. 5 is below 8. 9 is above 8 and counts. 7 is under 5, above 5 but below 8, so it does not count. The answer is 2.

**Why this example?** The last employee beats the direct boss and still loses to the head, the case a shallow check gets wrong.

### Brute force

From each employee walk up until a boss earns more. In a chain of 100000 people with rising salaries this is about 5 billion steps, far too slow.

### Optimal

All that matters about the bosses is their largest salary. So walk down from the head once and carry that number. A node counts if its salary is not below it. Then take the larger of the two and pass it to both children. Use your own stack, since a chain is too deep for plain recursion in some languages.

## Writing The Solution

Read the input, call `countStandouts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:salary-above-every-boss-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing only with the direct boss, or using `>` and losing the equal salaries.

**Carry down the one fact about the path that you need.**
