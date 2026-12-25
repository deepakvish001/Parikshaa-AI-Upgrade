## Problem

**Hide all but the last two digits of every number block that has at least k digits.**

```text
Input                     Output
4                         pay**-*6.5x12-3to45--67
pay98-76.5x12-3to45--67
```

The block `98-76.5` has five digits, which is at least 4, so three digits become `*`. The block `12-3` has only three digits. The two dashes in `45--67` make two short blocks.

## Understand The Problem

- A block may contain single dashes and dots between digits.
- Only digits count toward `k`.
- Separators are never replaced.

> **Note:** A separator belongs to a block only when a digit stands on both sides of it.

## Coming Up With The Solution

### Example 1: one broken number and one short one

Take `k = 4` and `ab5-5-5-5-.9`. The block `5-5-5-5` has four digits, so it becomes `*-*-5-5`. Then `-.` ends the block, and `9` is a block of one digit.

**Why this example?** It has single separators, which join, and a double one, which does not.

### Brute force

For every digit, walk both ways to find its block and count again. One block of 100000 digits then costs about 10 billion steps.

### Optimal

Handle one block at a time. Start at a digit. Move one step if the next character is a digit, or two steps if it is a separator with a digit after it. Count the digits on the way. If the count reaches `k`, go over the block again and replace the first `count - 2` digits. Continue after the block, so each character is visited at most twice.

## Writing The Solution

Read the input, call `hideNumbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hide-long-digit-runs-in-chat-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking the length of the block instead of its digit count.

**Find the whole group first, then decide what to do with it.**
