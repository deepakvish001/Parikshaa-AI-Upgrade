## Problem

**Roads open and close; name the k-th village that the team visits.**

```text
Input     Output
5 6       4
1 1 2 2   3
2 3       5
1 2
2 2
1 4
1 2
2 3
```

With all roads open the walk is 1, 2, 4, 5, 3. Closing the road above 2 hides 2, 4 and 5 together. Later only 4 stays hidden, so the third stop is 5.

## Understand The Problem

- Closing a road hides everything behind it, not only one village.
- A road behind a closed road can also be closed or opened; this matters later.
- `-1` means the walk is shorter than k.

> **Note:** Closed roads can lie inside one another, so one mark per village is not enough.

## Coming Up With The Solution

### Example 1: two closed roads on one line

Take a line 1, 2, 3, 4. Close the road above 3, then the road above 2. The walk is only 1. Open the road above 2 again. The walk is 1, 2, because the road above 3 is still closed.

**Why this example?** Opening one road must not undo the other one.

### Brute force

Walk the tree again for every question. With 50000 villages and 40000 events this is about 2 billion steps.

### Optimal

Fix the walk with all roads open. Each road then hides one unbroken block of it, and closing or opening a road only decides whether the block counts. Give every position a number: how many closed roads cover it. Closing adds 1 on the block, opening takes 1 away. A village is in today's walk exactly when its number is 0. Village 1 is never covered, so the smallest number in the whole array is always 0. Store in each segment tree node the minimum and how many positions have it. To find the k-th zero, go left if the left child holds at least k zeros, else subtract them and go right.

## Writing The Solution

Read the input, call `campStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:health-camp-walk-kth-village-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: setting the block to open when a road opens, which forgets the inner closed roads.

**For overlapping switches count covers, and count the positions that reach the minimum.**
