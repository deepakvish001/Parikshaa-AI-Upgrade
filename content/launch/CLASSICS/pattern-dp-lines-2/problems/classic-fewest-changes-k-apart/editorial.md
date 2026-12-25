## Problem

**Change as few entries as possible so that no route's load ever drops.**

```text
Input         Output
6 2           1
5 1 2 3 6 4
```

The routes are (5, 2, 6) and (1, 3, 4). The second is already fine. The first needs one change, because keeping 5 and 6 is the most it can keep.

## Understand The Problem

- Trips `i`, `i+k`, `i+2k` and so on belong to one route.
- Equal loads on a route are fine.
- A changed entry may be any whole number.

> **Note:** Routes never compare with each other, so the answer is the sum of the answers of the routes.

## Coming Up With The Solution

### Example 1: one bad entry

Take one route with loads 2, 9, 3, 4, 5. Keeping 2, 3, 4, 5 means only the 9 changes, to any number from 2 to 3. Keeping the 9 would force three changes.

**Why this example?** It shows that keeping whatever fits from the left can be a poor choice.

### Brute force

Try every set of entries to keep and check each route. That is 2 to the power `n` sets, useless beyond about twenty entries.

### Optimal

On one route the unchanged entries must never drop. Any such set can be kept, because the other entries can be set equal to a kept neighbour. So the changes are the route length minus its longest never-dropping subsequence. Find that with a list of the smallest possible last values: replace the first value larger than the new one, or append. Each entry costs one binary search.

## Writing The Solution

Read the input, call `fewestChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-changes-k-apart-run]]

The time complexity is O(n log(n/k)) and the extra space is O(n/k).

Common mistake: replacing the first value that is equal too, which counts equal loads as a drop.

**To change the fewest, keep the most.**
