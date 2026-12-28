## Problem

**Let the `k` nearest messages vote with weight one over their distance, and report each folder's share.**

```text
Input     Output
2         1 0.444444 0.555556 0.000000
4 2 3 3   0 0.500000 0.500000
0 2 1
3 4 0
4 3 0
9 9 2
0 0
3 1 3 2
7 1
7 0
8 0
7
```

Folder 0 has two of the three votes in case 1, yet it loses: both are 5 away and give 0.4 together, while the one at distance 2 gives 0.5.

## Understand The Problem

- Choosing the voters and weighing them are two separate steps.
- Shares are weights divided by their sum, so they add up to 1.
- An exact match switches the other voters off.

> **Note:** With weights, a large `k` does less harm: far rows still vote, but quietly.

## Coming Up With The Solution

### Example 1: a new SMS with 6 digits

Stored counts 5 (folder 1), 8 (folder 0), 10 (folder 0), new count 6, `k = 3`. The distances are 1, 2 and 4, the weights 1, 0.5 and 0.25. Folder 1 has 1 and folder 0 has 0.75, in all 1.75. The shares are 0.428571 and 0.571429: folder 1.

**Why this example?** A plain vote would say folder 0 by two to one.

### Brute force

Sort Python pairs of distance and index, then add up weights in a loop. It is right, but it handles 20,000 rows one number at a time.

### Optimal

Compute the squared distances of all rows in one step and keep them as whole numbers: then a distance is 0 exactly when the rows are equal. After a stable sort keep the first `k`. If any of them is 0, the weights are 1 for zeros and 0 for the rest; otherwise they are one over the root. A weighted count by folder gives the totals.

## Writing The Solution

Read the input, call `folder_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Adding a tiny number to the distance to avoid dividing by zero. It hides the case instead of deciding it, and the answer then depends on the number you picked.

**Decide what an exact match means before you divide by a distance.**
