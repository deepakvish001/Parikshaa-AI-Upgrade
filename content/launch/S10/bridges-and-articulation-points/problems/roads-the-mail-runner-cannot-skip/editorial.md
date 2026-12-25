## Problem

**List, in walking order, the roads that every route from s to t has to use.**

```text
Input     Output
6 6 1 6   3
1 2       1 5 6
2 3
3 4
4 2
4 5
5 6
```

The only way out of village 1 is road 1, and the only way to village 6 goes through villages 4, 5 and 6. Inside the loop 2, 3, 4 there are always two ways round.

## Understand The Problem

- A compulsory road is a road whose closing leaves no route from `s` to `t`.
- Two roads between the same pair of villages protect each other.
- `-1` means no route, while `0` means there are routes but no road is forced.

> **Note:** A road that splits the map is not always compulsory. It may lead to a dead end that Hemraj never needs.

## Coming Up With The Solution

### Example 1: a loop on the way and a side road

Take roads 1-2, 2-3, 3-1, 3-4, 4-5 and a side road 2-6, with s = 1 and t = 5. The roads that split the map are 3-4, 4-5 and 2-6. Only the first two lie between 1 and 5, so the answer has two roads, first 3-4 and then 4-5.

**Why this example?** The side road splits the map but is not on the way, so it shows why the path to t matters.

### Brute force

Find one route, then close each of its roads and search again. A route can have 60000 roads, so this needs billions of steps.

### Optimal

Search depth first from `s`, giving each village a visit time. Its low value is the earliest visit time that its subtree can reach, not counting the road it came by. Every route to `t` must cross a cut that some road of the tree path makes, and no road outside this path can be compulsory, because the path itself avoids it. A tree road from p down to v is compulsory exactly when `low[v] > tin[p]`. Walk from `t` to `s`, collect such roads and reverse the list. Use an explicit stack, because the search can be 60000 deep.

## Writing The Solution

Read the input, call `mustCross`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roads-the-mail-runner-cannot-s-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent village instead of the parent road. A doubled road then looks like a single one.

**Bridges between two places are the bridges on one tree path between them.**
