## Problem

**Count the people whose two side branches differ by no more than their own coins.**

```text
Input          Output
6              3
2 9 1 4 -1 6
```

The two childless people count. So does the 9, with sides 4 and 0. The 1 has a gap of 6 and the head a gap of 6, both more than their coins. That makes 3.

## Understand The Problem

- Each number is the coins of one person, and `-1` means no child.
- A side is a whole branch, not only the child.
- A gap equal to the own coins is allowed.

> **Note:** The person's own coins never go into either side, but they do go into the branch total passed upward.

## Coming Up With The Solution

### Example 1: a gap that just fits

Take `4 9 3 2`. Under 4, the left branch holds 9 + 2 = 11 and the right holds 3, a gap of 8, more than 4. The 9 has sides 2 and 0, which fits. The two people without children count. The answer is 3.

**Why this example?** The whole left branch of 4 has to be added, not only the child with 9 coins.

### Brute force

For every person add both branches from scratch. In a line of 100000 people this is about 5 billion additions, far too slow.

### Optimal

A branch total is the person's coins plus the totals of the two child branches. So handle children before parents and every total is built once. At each person compare the difference of the two totals with the own coins. To stay safe in a very long line, list the nodes level by level and go through that list backwards.

## Writing The Solution

Read the input, call `countCoverable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-branches-own-coins-cove-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing only the coins of the two children instead of their whole branches.

**Compute each branch once, from the bottom up.**
