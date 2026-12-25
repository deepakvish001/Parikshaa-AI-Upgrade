## Problem

**List, from left to right, every walk from post 1 to an end post whose points add up to `target`.**

```text
Input       Output
5 11        2
5 4 6 2 7   5 4 2
2 3         5 6
4 5
0 0
0 0
0 0
```

The three walks score 11, 16 and 11. So two of them match, and the one that turns left at post 1 is printed first.

## Understand The Problem

- `val[i]` is the points of post `i`, and `left[i]`, `right[i]` are the posts below it.
- A walk counts only when it ends at a post with both sides empty.
- With no match the output is just `0`.

> **Note:** Points can be negative, so a total above `target` can still come back down.

## Coming Up With The Solution

### Example 1: a walk that goes down and returns

Take post 1 with 2 points, left post 2 with 6 and right post 3 with 1, and target 3. Go to post 2: the list is 2 6, need is -5, no match. Remove post 2. Go to post 3: the list is 2 1 and need is 0, so save a copy. Remove post 3, then post 1.

**Why this example?** One list serves both walks, because post 2 is removed before post 3 is added.

### Brute force

Climb from each end post to post 1, add the points, and sort the matching walks by their turns. With 5000 posts in an uneven shape this repeats the upper posts thousands of times.

### Optimal

Walk down once, depth first, left before right. Carry `need`, the points still wanted, and one list of the current posts. At an end post with `need = 0`, copy the list into the answer. On the way back, remove the last post. Left before right gives the required order without any sorting.

## Writing The Solution

Read the input, call `pathSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-village-fair-point-wal-run]]

The time complexity is O(n + s), s is the length of the output and the extra space is O(h).

Common mistake: saving the list itself. It changes later, and at the end every saved walk is empty.

**Add on the way down, copy at a leaf, undo on the way up.**
