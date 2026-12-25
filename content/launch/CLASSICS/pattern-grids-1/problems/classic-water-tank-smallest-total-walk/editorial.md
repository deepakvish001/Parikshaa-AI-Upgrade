## Problem

**Find the empty plot with the smallest total walking distance to all houses.**

```text
Input   Output
2 3     4
H.H
..H
```

The top middle plot touches two houses and is 2 steps from the third, so its sum is 4. The other plots give more.

## Understand The Problem

- Walks cross empty plots only. A house can be entered but not crossed.
- A plot counts only if every house can be reached from it.
- `-1` means no plot qualifies.

> **Note:** There are at most 50 houses but up to ten thousand plots, and that difference decides the direction of the search.

## Coming Up With The Solution

### Example 1: a single lane with two houses

Take `H...H`. The three plots are 1 and 3, 2 and 2, 3 and 1 steps from the two houses. Every plot has the sum 4, so the answer is 4.

**Why this example?** It shows that several plots can tie, and only the sum is asked.

### Brute force

Run a search from each empty plot and add the distances to the houses it meets. With ten thousand plots this is about 100 million cell visits.

### Optimal

A walk is the same length in both directions. So run one BFS from each house over the empty plots. Each plot it reaches gets the distance added to its sum and its counter raised by one. After all searches, look at the plots whose counter equals the number of houses and take the smallest sum. At most 50 searches of ten thousand cells are enough.

## Writing The Solution

Read the input, call `tankWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-water-tank-smallest-to-run]]

The time complexity is O(H · R · C), H is the number of houses and the extra space is O(R · C).

Common mistake: forgetting the counter. A plot cut off from some houses then has a small sum and wrongly wins.

**Start the search from the side that has fewer starting points.**
