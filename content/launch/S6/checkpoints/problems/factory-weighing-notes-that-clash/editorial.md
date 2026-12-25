## Problem

**Keep the weighing notes that can all be true together, and answer questions about differences from them.**

```text
Input     Output
4 6       ?
1 1 2 5   3
2 1 3     -3
1 3 2 2   1
2 1 3
1 1 3 9
2 3 1
```

Note 1 says box 2 is 5 grams heavier than box 1. Note 3 says box 2 is 2 grams heavier than box 3. So box 3 is 3 grams heavier than box 1, and a note saying 9 must be thrown away.

## Understand The Problem

- A note is judged only against the notes kept before it.
- A repeated note that agrees is kept.
- A thrown away note changes nothing.

> **Note:** Linked boxes need not have known weights. Only the differences inside a group are fixed.

## Coming Up With The Solution

### Example 1: two groups that become one

Box 2 is 4 heavier than box 1, and box 4 is 1 heavier than box 3. Now a note says box 3 is 10 heavier than box 2. So box 4 is 4 + 10 + 1 = 15 heavier than box 1.

**Why this example?** It shows that joining two groups must use the distance of both boxes from their roots.

### Brute force

Keep the notes as edges and search the group for every line. With 30000 lines and large groups that is about 900 million steps.

### Optimal

For every box store `extra`, its weight minus the weight of its parent. `find` walks to the root, then goes back adding these, so that every box on the path points straight at the root. For a note between roots `ra` and `rb`, set `extra[rb] = extra[a] + w - extra[b]`. If both are already in one group, the difference is `extra[b] - extra[a]`; a note that says something else is thrown away. A question with different roots has no answer.

## Writing The Solution

Read the input, call `weighBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-weighing-notes-that-cl-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: linking the roots with `w` itself and forgetting the offsets of `a` and `b`.

**A disjoint set union can carry the difference to the parent along with the parent.**
