## Problem

**Count the stretches of register lines that can all be true together.**

```text
Input   Output
3 4     7
1 2 5
2 3 1
1 3 6
3 1 2
```

Lines 1 to 3 agree. Starts 1, 2, 3 and 4 allow 3, 2, 1 and 1 stretches, 7 in all.

## Understand The Problem

- A stretch is consecutive lines.
- Lines clash only when two weavers are already linked and the new difference differs.
- A line about one weaver is true only with `d = 0`.

> **Note:** Every part of a true stretch is also true.

## Coming Up With The Solution

### Example 1: a clash that needs the oldest line

Lines "1 has 1 more than 2", "2 has 1 more than 3", "3 has 1 more than 1". The third clashes because the first two force 1 to have 2 more than 3. Starting at line 1 gives 2 stretches, at line 2 it gives 2, at line 3 it gives 1: 5.

**Why this example?** After a clash, only the oldest line has to go, not all of them.

### Brute force

Restart from every line and add until a clash. That is about 4.5·10^8 line additions, each with its own group changes.

### Optimal

Let `end(l)` be the first line that can not be added when we start at `l`. Removing the first line never creates a clash, so `end` never decreases. Solve the middle start by adding lines one by one. Starts to its left have their end at most there, starts to its right at least there, so each half gets its own range of ends. Lines that belong to every stretch of a half are added once before the recursion and undone after it. Use a union-find that stores for each node the difference to its parent, joins small under large and never compresses paths, so undo is just resetting one node.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wage-register-contradiction-fr-run]]

The time complexity is O(m log m log n) and the extra space is O(n + m).

Common mistake: clearing everything at a clash and starting fresh from the bad line. Older lines that are still fine get lost.

**A union-find can not delete old lines, but divide and conquer can arrange that it only ever adds and undoes.**
