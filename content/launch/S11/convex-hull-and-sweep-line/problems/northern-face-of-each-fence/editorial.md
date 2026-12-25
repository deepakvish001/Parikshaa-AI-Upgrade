## Problem

**For every fence, find how much of its east-west extent has no fence to its north.**

```text
Input        Output
3            7 3 2
0 0 10 0
2 3 5 4
7 -2 12 -2
```

From x = 0 to 2 the first fence is on top, from 2 to 5 the second, from 5 to 10 the first again, and from 10 to 12 the third. So the answers are 7, 3 and 2.

## Understand The Problem

- A fence is given by its west end and its east end.
- Only the length along the x axis counts, so it is a whole number.
- A hidden fence gets 0.

> **Note:** Between two neighbouring end places the set of fences, and their order, stays the same.

## Coming Up With The Solution

### Example 1: a small roof over a long fence

Take fences from (0, 0) to (6, 0) and from (1, 2) to (3, 2). The end places are 0, 1, 3 and 6. On 0 to 1 the long one is on top. On 1 to 3 the short one is. On 3 to 6 the long one again. The answers are 4 and 2.

**Why this example?** It shows that a hidden fence can appear again after the upper one ends.

### Brute force

Cut the map at all ends and check every fence in every strip. That is about 800 million checks for 20000 fences.

### Optimal

Sort the ends by x, ends before starts. Keep the fences cut by the sweep line in south-to-north order. Because fences never cross, that order stays valid. Before handling an end place, add the distance from the previous place to the top fence. To start a fence, binary search: fence `j` is south of the new left end when the cross product says the point is above `j`. The same search with the right end finds a fence that ends. Insert or remove it there.

## Writing The Solution

Read the input, call `seenLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:northern-face-of-each-fence-run]]

The time complexity is O(n log n) comparisons and the extra space is O(n).

Common mistake: sorting fences once by a fixed height such as the left y. Slanted fences compare differently at different x.

**Segments that never cross keep their order, so one sorted list is enough.**
