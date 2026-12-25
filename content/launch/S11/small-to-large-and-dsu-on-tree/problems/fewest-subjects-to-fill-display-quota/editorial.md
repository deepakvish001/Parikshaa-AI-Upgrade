## Problem

**For every branch, find the fewest subjects whose books in its area reach its quota.**

```text
Input       Output
5           2 1 1 1 -1
1 1 2 2
1 2 1 2 2
5 3 1 1 2
```

Branch 1 has three books of subject 2 and two of subject 1. A quota of 5 needs both. Branch 5 has one book but wants two, so it gets -1.

## Understand The Problem

- The area of `v` is its whole subtree.
- Picking a subject gives all its books in the area.
- Branches are answered independently.

> **Note:** The best choice is always the largest subjects first. So only the list of counts matters, not the names.

## Coming Up With The Solution

### Example 1: counts by size

Say an area has counts 4, 2, 2, 1 and the quota is 7. Take 4, then one 2, then the other 2: the total 8 passes 7, so the answer is 3. Both subjects of count 2 are not the same thing as a class to take whole: with quota 5 the answer is 2.

**Why this example?** It shows that the last frequency is often used only partly.

### Brute force

Count every area from scratch and sort the counts. In a long line of 45000 branches this is about 10^9 steps.

### Optimal

Keep the counts of the child with the largest subtree and add the other subtrees again. Each branch is then added at most about `log n` times. Index a Fenwick tree by frequency, largest first, with the number of subjects and of books at each frequency. Walk down it while the books stay below the quota. The next frequency `f` supplies the rest, so add the missing books divided by `f`, rounded up.

## Writing The Solution

Read the input, call `minSubjects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-subjects-to-fill-displa-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: taking every subject of the last frequency, or rounding the division down.

**Keep the heavy child's counts, and search over frequencies instead of over subjects.**
