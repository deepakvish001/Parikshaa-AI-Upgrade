## Problem

**Say whether the cables form one tree, and if not, which of the two rules breaks.**

```text
Input   Output
5 4     TREE
1 2
1 3
3 4
3 5
```

The four cables 1-2, 1-3, 3-4 and 3-5 reach all five rooms. None of them joins two rooms that were already connected, so there is no loop.

## Understand The Problem

- A cable works both ways, so `u v` and `v u` mean the same link.
- Two cables between the same pair are a loop.
- One room with no cables is already a tree.

> **Note:** The two rules can break together. That is why the answer has four words and you must finish all cables before you answer.

## Coming Up With The Solution

### Example 1: a loop and a lonely room

Take 4 rooms and cables 1-2, 2-4, 4-1. The first two join rooms 1, 2 and 4. The third joins two rooms already together, so there is a loop. Room 3 is still alone, so the answer is `BOTH`.

**Why this example?** There are exactly 3 cables for 4 rooms, the right count for a tree, and still both rules break.

### Brute force

Give each room a label and copy the smaller label along cables until nothing changes. The number of different labels is the number of groups. A forest with that many groups has `n` minus groups cables, so any extra cable means a loop. In a long chain this needs many rounds, about 3 billion steps at the limits.

### Optimal

Keep for every room a leader. For each cable, find the leaders of both ends. If they are the same, the two rooms were connected already, so remember that a loop exists. If not, point one leader to the other and lower the group count. At the end, the loop mark and the group count give the word. Shortening the paths while you search keeps every find very fast.

## Writing The Solution

Read the input, call `checkWiring`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-cables-one-tree-run]]

The time complexity is O((n + m) · α(n)) and the extra space is O(n).

Common mistake: deciding from `m == n - 1` only. A loop in one corner and a lonely room in another also give that count.

**A tree is connected and has no loop, and you must check both.**
