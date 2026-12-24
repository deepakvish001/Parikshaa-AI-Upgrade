## Problem

**Count the people whose left branch and right branch hold the same number of coins.**

```text
Input         Output
6             5
5 3 3 1 1 2
```

The three people without children count. So do the left 3, with 1 and 1, and the head, with 5 and 5. That makes 5.

## Understand The Problem

- Each number is the coins of one person, and `-1` means no child.
- A side is a whole branch, not only the child.
- A person without children has 0 on both sides.

> **Note:** The person's own coins never go into the comparison, but they do go into the branch total.

## Coming Up With The Solution

### Example 1: two different shapes, one total

Take `9 3 5 2`. Under 9, the left branch holds 3 + 2 = 5 and the right holds 5, so 9 counts. 3 has 2 and 0. The two people without children count. The answer is 3.

**Why this example?** The sides look different and still match, so the whole branch has to be added, not just the child.

### Brute force

For every person add both branches from scratch. In a line of 100000 people this is about 5 billion additions, far too slow.

### Optimal

A branch total is the person's coins plus the totals of the two child branches. So handle children before parents and every total is built once. Recursion in postorder does this. To stay safe in a very long line, list the nodes level by level and go through that list backwards.

## Writing The Solution

Read the input, call `countBalanced`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:family-branches-with-equal-coi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing only the coins of the two children instead of their whole branches.

**Compute each branch once, from the bottom up.**
