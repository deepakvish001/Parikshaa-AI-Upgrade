## Problem

**List the page slips that are not contained in any other slip, one copy of identical ones.**

```text
Input   Output
6       3
4 9     1 8
1 5     4 9
2 3     6 12
1 8
6 12
7 12
```

Slips 1-5 and 2-3 are inside 1-8, and 7-12 is inside 6-12. So 1-8, 4-9 and 6-12 stay.

## Understand The Problem

- A slip covers another when it starts no later and ends no earlier.
- Overlapping is not covering: 4-9 and 6-12 both stay.
- The kept slips are printed by first page.

> **Note:** Identical slips cover each other, and exactly one of them is printed.

## Coming Up With The Solution

### Example 1: two slips that share a first page

Take slips (3, 7), (3, 11), (5, 9), (8, 14). Sorted, they are (3, 11), (3, 7), (5, 9), (8, 14). The first stays and the farthest page is 11. The next two end at 7 and 9, so both go. The last ends at 14, beyond 11, so it stays.

**Why this example?** It has equal first pages and a slip covered by one that is not its neighbour in the sorted list.

### Brute force

Compare every slip with every other slip. With 30000 slips that is up to 900 million checks.

### Optimal

After sorting by first page, every slip that could cover the current one stands before it. For equal first pages the longer one comes first, so it is also before. An earlier slip covers the current one exactly when it ends no earlier. So only the farthest last page matters. If the current last page is beyond it, keep the slip and update; otherwise drop it. One scan does this.

## Writing The Solution

Read the input, call `keptSlips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-photocopy-slips-inside-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting equal first pages with the shorter slip first, which keeps a slip that the next one covers.

**Start upward, end downward, then watch the farthest end.**
