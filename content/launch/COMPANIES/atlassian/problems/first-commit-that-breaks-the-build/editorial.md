## Problem

**Find the first commit after which some compile link lies on a loop.**

```text
Input   Output
3 5     4
1 2 0
2 1 0
2 3 1
3 1 0
1 3 1
```

After commit 3 the only loop is between modules 1 and 2, made of run-time links. Commit 4 adds 3 to 1, and now 2, 3 and 1 form a loop that holds the compile link 2 to 3.

## Understand The Problem

- Each line adds one link from `u` to `v`; `t = 1` is strict.
- A loop of run-time links only is allowed.
- The answer `0` means all `m` commits are safe.

> **Note:** The newest commit can break the build even when it is a run-time link, because it can close a loop around an old compile link.

## Coming Up With The Solution

### Example 1: a loop closed late

Take links 1 to 2 (compile), 2 to 3 (run-time) and 3 to 1 (run-time). After two commits there is no loop. The third makes one, and it holds the compile link, so the answer is 3.

**Why this example?** The breaking commit is not a compile link. It shows that checking only new compile links is not enough.

### Brute force

Add commits one at a time and, for every compile link, search for a way back. With 60000 commits this is many billions of steps.

### Optimal

Links are never removed, so a broken build stays broken. That means the first broken prefix can be found by binary search, about 16 tries. For one prefix, find the strongly connected components with an explicit stack; a compile link is on a loop exactly when both its ends are in the same component. A plain "is there a loop" test is not enough, because run-time loops are fine.

## Writing The Solution

Read the input, call `firstBreak`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-commit-that-breaks-the-b-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: using the modules left over by a topological sort as "the loop"; modules hanging below a loop are left over too.

**When things are only added, binary search on time turns a changing graph into a fixed one.**
