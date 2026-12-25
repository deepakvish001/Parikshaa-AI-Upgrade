## Problem

**Choose one village for a new rescue post so that as few villages as possible are exposed.**

```text
Input    Output
9 10 1   5 2
1
1 2
2 3
3 1
3 4
4 5
5 8
8 9
9 5
2 6
6 7
```

The ring 1, 2, 3 holds the only post. The group 5, 8, 9 hangs below village 4, so a post there saves 4 villages and leaves 6 and 7.

## Understand The Problem

- A road can cut villages off only if it is a lifeline (a bridge).
- A village with a post is never exposed, and a village between two posts is safe too.
- If nothing is exposed now, the answer is `1 0`.

> **Note:** Two roads between the same villages are never a lifeline, so skip the parent road by its number.

## Coming Up With The Solution

### Example 1: a fork with a ring

Take the line 1-2-3 with the post in 1, and add roads 2-4, 4-5, 5-6, 6-4. The groups are 1, 2, 3 and 4-5-6. A post in 3 saves 2 villages. A post in the ring saves 4 villages, so the ring wins.

**Why this example?** The two arms are equally many roads long, but they carry different numbers of villages.

### Brute force

Try each village, close each road and search again. That is about n times m searches, far beyond the limit.

### Optimal

Find the lifelines with low values and shrink every group joined without them into one node. The result is a tree. Root it at a group with a post. A group is safe if some post lies in its subtree, because closing any road leaves either the post above or the post below. All other groups are exposed. A new post saves the groups on the way from its group up to the safe part. So `gain[group] = gain[parent] + size`, and the largest gain wins. Among the best groups take the smallest village number.

## Writing The Solution

Read the input, call `onePost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-more-rescue-post-for-hills-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: counting only the groups that hold a post as safe, or choosing the deepest group instead of the heaviest way.

**Safe means between posts; a new post buys one more path.**
