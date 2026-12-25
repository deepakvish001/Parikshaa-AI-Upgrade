## Problem

**For every road, count the other roads that become lifelines when this road alone is closed.**

```text
Input   Output
7 8     3 3 3 3 0 2 2 2
1 2
2 3
3 4
4 1
4 5
5 6
6 7
7 5
```

The square is one round, so its four roads depend on each other. The triangle is another round. The link between them is a lifeline already.

## Understand The Problem

- A new lifeline `j` was on a round before, and every such round used road `i`.
- A road that is already a lifeline lies on no round, so closing it changes nothing: its answer is 0.
- Parallel roads are separate roads.

> **Note:** Two roads are partners when closing both cuts the map and closing one of them alone does not. This relation splits the roads into groups.

## Coming Up With The Solution

### Example 1: three paths between two villages

Join villages 1 and 2 by the paths 1-3-2, 1-4-2 and a direct road. Close road 1-3: only road 3-2 becomes a lifeline. Close the direct road: nothing does, because the other two paths still make a round.

**Why this example?** All five roads are in one joined block, yet the answers differ. So the block size is not the answer.

### Brute force

Close road i, then test every other road with a search. That is about m squared searches, far too slow for 60000 roads.

### Optimal

Grow a search tree. Every extra road makes one round with the tree. Roads `i` and `j` are partners exactly when the same set of extra roads covers both, where an extra road covers itself. Comparing sets is slow, so give each extra road a random 60-bit number. A tree road gets the XOR of the numbers covering it: add the number at both ends of the extra road and XOR up the tree. Equal numbers mean equal sets, except with a tiny chance. The value 0 means nothing covers the road. The answer is the count of the same number minus 1.

## Writing The Solution

Read the input, call `newLifelines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-lifelines-after-road-under-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using road numbers instead of random numbers, since 1 XOR 2 XOR 3 is 0.

**A set of covering roads can be compared as one random XOR.**
