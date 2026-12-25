## Problem

**After each move of a number range between two rooms, give the largest neighbour difference in both rooms.**

```text
Input              Output
5 3 4              190 45
1 10               0 45
1 200              0 100
2 100              0 100
1 50
1 55
1 2 40 60
2 3 52 150
3 1 1 1000000000
2 1 500 600
```

Room 1 starts with 10, 50, 55, 200. Move 1 takes 50 and 55, so room 1 keeps 10 and 200, a gap of 190, and room 2 holds 50, 55, 100, a gap of 45.

## Understand The Problem

- A move takes every number of room `u` inside the range, not just one.
- The gap looks only at neighbours in the same room.
- The two rooms of a move are always different.

> **Note:** Books of the two rooms can interleave, so the moved block can land between books already in room v.

## Coming Up With The Solution

### Example 1: joining two small rooms

Room P has 2 and 30, room Q has 12 and 40. The gaps are 28 and 28. Put Q into P: the list is 2, 12, 30, 40, with differences 10, 18, 10. The gap becomes 18, smaller than both old gaps.

**Why this example?** The new gap cannot be found from the two old gaps, so the structure must look at the numbers in order.

### Brute force

Keep lists, move the matching numbers and sort again. With 20000 moves of 25000 books this is hundreds of millions of steps.

### Optimal

A node covering a range of numbers knows its smallest, largest and gap. A parent takes the larger of the two child gaps and the difference between the right child's smallest and the left child's largest. Make such a tree for every room, with nodes only where books exist. To move a..b, split room u's tree: a node fully inside the range is handed over in one step, and only nodes on the two borders are copied. Then merge the cut tree into room v: where only one of them has a node, take it whole. Every merge step removes a node, and each split creates only about 60, so the total work stays near (n + q) log C.

## Writing The Solution

Read the input, call `widestGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:moving-book-blocks-widest-numb-run]]

The time complexity is O((n + q) log C), C = 10^9 and the extra space is O((n + q) log C).

Common mistake: computing the new gap from the old gaps of the two rooms. Interleaved numbers break it.

**To move a whole value range between sets, split one tree and merge the piece into another.**
