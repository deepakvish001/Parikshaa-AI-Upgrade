## Problem

**For each node of a tree, find the longest run of following sizes present in its subtree.**

```text
Input       Output
5           4 3 1 1 1
1 1 2 2
4 6 9 7 5
```

Smiths 4 and 5 give smith 2 the sizes 7 and 5, which surround his own 6. Smith 3 adds 9 to smith 1, who then holds 4 to 7 and 9.

## Understand The Problem

- A team is a subtree, and only different sizes matter.
- Sizes are large, so they are kept in a hash map, not an array.
- Teachers have smaller numbers, so no tree walk is needed.

> **Note:** Going from `n` down to 1 finishes every pupil before his teacher.

## Coming Up With The Solution

### Example 1: two runs joined by one size

A set holds 2, 3 and 5, 6, 7. Run 2 to 3 has length 2 at both ends; run 5 to 7 has length 3. Add 4: the left run is 2 and the right is 3, so the new length is 6, written at sizes 2 and 7.

**Why this example?** It shows that only the two ends must be updated, because a new value can only ever touch an end.

### Brute force

Collect the sizes of every team and scan them. In a line of 50000 smiths that is about `1.25·10^9` values.

### Optimal

Give each node a map from size to run length. Join a child's map into the parent's, pouring the smaller into the larger, so a value moves at most about 16 times. To add `x` not present, read the lengths at `x-1` and `x+1`, add them plus 1, and write it at `x` and at both new ends. The node's answer is the largest length seen, taking the better of both maps before pouring.

## Writing The Solution

Read the input, call `longestRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smiths-team-unbroken-shoe-size-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding a size twice, or forgetting the best of the child's map after swapping the two maps.

**Merge the small into the large, and keep what you need only at the ends of each run.**
