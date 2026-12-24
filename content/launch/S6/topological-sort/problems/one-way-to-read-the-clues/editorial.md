## Problem

**Decide between no valid order, one, or many, and report the order or the first choice.**

```text
Input   Output
4 4     UNIQUE
2 4     2 4 1 3
4 1
1 3
2 1
```

Only note 2 has nothing before it. After it, only note 4 is free, then only note 1, then only note 3. So there is exactly one order.

## Understand The Problem

- A rule `u v` puts `u` before `v`.
- A choice means two notes are free at the same moment.
- A circle means some notes can never be read.

> **Note:** A circle wins over a choice: with a circle there is no valid order at all.

## Coming Up With The Solution

### Example 1: a late choice and a hidden circle

Take rules `1 2`, `1 3` on 3 notes. Note 1 is forced at step 1. Then notes 2 and 3 are both free, so the answer is `MANY 2`. Add rules `2 3` and `3 2`, and the answer becomes `IMPOSSIBLE`.

**Why this example?** The same rules give a choice and, with two more rules, no order at all. So the circle check must come first in the final answer.

### Brute force

At each step scan all rules to list the free notes. With 100000 notes this is billions of checks.

### Optimal

Keep for each note the unread notes before it, and a list of free notes. Before taking one, if the list has two or more and no choice is recorded yet, record the step number. Take any note, free others. At the end, fewer than `n` notes read means a circle. Otherwise a recorded step means many, and none means unique.

## Writing The Solution

Read the input, call `readingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-to-read-the-clues-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: stopping at the first choice without checking for a circle.

**A unique order means the ready list always holds exactly one node.**
