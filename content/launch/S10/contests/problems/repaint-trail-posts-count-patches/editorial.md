## Problem

**Repaint ranges of posts with a colour table and count the patches of a range.**

```text
Input       Output
5 4         4
RGGBR       3
2 1 5       2
1 1 4 RRB
2 1 5
2 3 4
```

RGGBR has 4 patches. Turning green into red on posts 1..4 gives RRRBR with 3 patches, and posts 3..4 are RB with 2.

## Understand The Problem

- A table is applied to the old colours, all posts at once.
- A table may send two colours to one, so patches can merge.
- A question looks only at posts inside its range.

> **Note:** The number of patches is one more than the number of neighbour pairs with different colours.

## Coming Up With The Solution

### Example 1: two paints on a short row

Start with RGB. The table RRG gives RRG. Then the table GGB gives GGG: red became green and green stayed green. One patch remains.

**Why this example?** It shows that a later table works on the result of the earlier one.

### Brute force

Keep a list, repaint post by post and count again for every question. That is up to 1.6 billion steps.

### Optimal

In a segment tree every node keeps its first colour, its last colour and nine counts: how many neighbour pairs inside it are (x, y). Two halves join by adding the counts and one more pair, made of the left half's last post and the right half's first post. A colour table f moves the count of (x, y) to (f(x), f(y)) and changes the end colours, so a whole block is repainted at once. The lazy tag stores a table; a new table is applied after the stored one. A question collects the blocks from left to right. In Python each colour can also be one big integer with a bit per post.

## Writing The Solution

Read the input, call `paintPatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repaint-trail-posts-count-patc-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: storing only the number of patches, which cannot be updated when two colours become one.

**Keep enough in a node so that any future table can be applied to it.**
