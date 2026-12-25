## Problem

**Count slip and folder matches inside linked groups before the removals and after each one.**

```text
Input         Output
5 3 2         19 13 8
1 1 1 2 2
3 -2 4 -1 5
1 2
4 5
2 3
```

The tube that stays is 2-3. Putting back tube 4-5 adds 5 matches, and putting back tube 1-2 adds 3 folders meeting 2 slips, 6 more. So the answers read 19, 13, 8.

## Understand The Problem

- Tube `i` for `i ≤ d` is gone after day `i`.
- Only equal subjects match, and only inside one linked group.
- The output starts with the state before any work.

> **Note:** A removal can split a group in a way that is hard to find. An addition only joins two groups.

## Coming Up With The Solution

### Example 1: four rooms of one subject

Folders 2, slips 3, folders 4, slips 1, all with one subject, in a line. Joining rooms 1 and 2 gives 2 · 3 = 6. Joining rooms 3 and 4 adds 4 · 1 = 4. Joining the two groups adds 2 · 1 + 4 · 3 = 14, so the total is 24, which equals 6 folders times 4 slips.

**Why this example?** It shows that a join adds only the pairs that cross it.

### Brute force

Rebuild the groups for every day and count again. With 30000 days and 60000 rooms and tubes this is close to 2 billion steps.

### Optimal

Read the days backwards, so tubes are only added. Each group keeps a map from subject to its folders and slips. To join two groups, walk the smaller map. For each subject, add `folders_small · slips_big + slips_small · folders_big` to the total, then add the entry to the large map. An entry moves only when its map at least doubles, so there are about `n log n` moves in all. Write the total down before each tube goes back.

## Writing The Solution

Read the input, call `tallySlips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slips-that-can-still-find-fold-run]]

The time complexity is O(m α + n log² n) and the extra space is O(n + m).

Common mistake: keeping the total in 32 bits. It can pass 10 to the power 14.

**For a count inside groups under deletions, go backwards and pay only for the pairs that cross a join.**
