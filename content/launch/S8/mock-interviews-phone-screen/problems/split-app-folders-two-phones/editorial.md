## Problem

**Pick one folder below the top so that moving its whole contents splits the data as evenly as possible.**

```text
Input            Output
5                2 15
1 1 2 2
30 10 40 20 25
```

Folder 2 carries folders 4 and 5 with it, 55 MB in all. The other phone keeps 70 MB. No other folder comes closer to half of 125.

## Understand The Problem

- `size[i]` counts only the files directly in folder `i`.
- Moving a folder moves its whole subtree.
- Folder 1 cannot be moved.

> **Note:** Parents have smaller numbers than their children.

## Coming Up With The Solution

### Example 1: a line of folders

Take a line 1, 2, 3 with sizes 2, 5, 6. From the bottom, folder 3 holds 6, folder 2 holds 11 and folder 1 holds 13. Moving 2 gives a difference of 9, moving 3 gives 1. The answer is folder 3 with 1.

**Why this example?** The deeper folder wins, though it sits under the other.

### Brute force

For every folder, walk up to the top and add its size along the way. In a line of 50000 folders that is about 1 billion additions.

### Optimal

If a subtree weighs `M` and everything weighs `T`, the difference is `|T - 2M|`. So only the subtree totals are needed. Because a child has a larger number than its parent, going from `n` down to `2` finishes each folder before it is added to its parent. Then try every folder from 2 to `n`, keeping the first smallest difference.

## Writing The Solution

Read the input, call `bestFolder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:split-app-folders-two-phones-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding from 2 upwards, which passes totals on before they are complete.

**Children first, then every cut is one subtraction.**
