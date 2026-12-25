## Problem

**Find the largest OR of a non-empty group of numbers, and count the groups that reach it.**

```text
Input   Output
3       3 5
3 1 2
```

The OR of 3, 1 and 2 is 3. Any group with the first player gives 3, which is four groups, and the group of 1 and 2 gives 3 too.

## Understand The Problem

- Bit `b` stands for one shot, so OR means the union of shots.
- The largest OR is the OR of all numbers, because adding never removes a bit.
- Groups are chosen by players, so equal numbers still count separately.

> **Note:** With all zeros the empty group also has OR 0, but it is not allowed.

## Coming Up With The Solution

### Example 1: two players with the same shots

Take 4, 4 and 1. The OR of all is 5. A group needs the player with value 1 and at least one of the two 4s. That gives three groups: each 4 with 1, and both 4s with 1.

**Why this example?** It shows that the two equal numbers give different groups, and that one value alone is never enough.

### Brute force

Take each of the 2^n groups and OR its numbers again from the start. With 22 players this is about 90 million small steps, too slow in Python.

### Optimal

Keep a count for every OR value, starting with one empty group at 0. For each new number x, every old value v gives a new group with value `v | x`, so add the count of v to it. At the end read the count at the OR of all numbers, and subtract 1 if that OR is 0.

## Writing The Solution

Read the input, call `maxOrCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-teams-that-cover-most-run]]

The time complexity is O(n · min(2^n, 2^17)) and the extra space is O(min(2^n, 2^17)).

Common mistake: building a set of the numbers first. That throws away equal players and makes the count too small.

**When many subsets share a value, count values, not subsets.**
