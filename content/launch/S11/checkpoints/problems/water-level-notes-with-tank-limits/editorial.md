## Problem

**Accept or reject each note about level differences, and count the levels still possible.**

```text
Input    Output
3 5      5
10 6 8   4
1 2 2    0
2 3 3    4
3 1 -4   4
1 3 5
2 2 0
```

Tanks 1 and 2 differ by 2, then 2 and 3 by 3. So the levels are `a`, `a+2`, `a+5` with limits 10, 6 and 8. That gives `a` from 0 to 3, or 4 levels, and later notes must fit this group.

## Understand The Problem

- The differences inside a group are fixed by the accepted notes.
- The only freedom is one number per group, so the count is the same for every member.
- A rejected note leaves no trace.

> **Note:** Differences between two roots can reach 3 billion.

## Coming Up With The Solution

### Example 1: two tanks of height 5

Take heights 5 and 5 and the note `1 2 3`. Tank 1 is `a` and tank 2 is `a+3`. Both limits give `a` from 0 to 2, so 3 levels. A second note `1 2 1` contradicts the first and prints 0.

**Why this example?** It shows the two reasons to reject: a wrong difference, or an empty interval.

### Brute force

Try every vector of levels after each note. With heights up to a billion this is impossible.

### Optimal

Use union-find where `diff[v]` is the level of `v` minus the level of its parent, added up along the path during compression. A root keeps `[low, high]`, the values of its own level that keep all members inside their tanks. A note in one group is true exactly when `diff[y] - diff[x] = d`. For two groups with roots `a` and `b`, the note fixes the level of `b` as the level of `a` plus `shift = diff[x] + d - diff[y]`. So intersect `[low[a], high[a]]` with `[low[b] - shift, high[b] - shift]`. If it is empty, reject. Otherwise join by size and keep the intersection.

## Writing The Solution

Read the input, call `checkNotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-level-notes-with-tank-li-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: Checking the limits only for the two tanks named in the note.

**Fixed differences turn a whole group into one unknown, and its limits into one interval.**
