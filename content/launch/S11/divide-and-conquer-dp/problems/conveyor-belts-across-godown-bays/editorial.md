## Problem

**Cut the row into `k` bays so that the total belt length is smallest.**

```text
Input         Output
6 2           1
1 2 1 2 3 3
```

Bays 1-2 and 3-6 need only the belt between the two sacks of type 3, of length 1.

## Understand The Problem

- A belt belongs to one bay and one crop type.
- Its length is the last position minus the first position inside the bay.
- Exactly `k` bays are needed, and none is empty.

> **Note:** A type that appears once in a bay costs nothing there.

## Coming Up With The Solution

### Example 1: two types that cross

Take sacks 4, 6, 4, 6 and two bays. Cutting in the middle leaves no repeat in any bay, so the total is 0. One bay would need length 2 for each type, so 4.

**Why this example?** It shows that one good cut can remove several belts.

### Brute force

For each layer and each end, grow the last bay to the left and try every cut. This is about 250 million steps at the largest size.

### Optimal

A belt from first to last sack is the same as the gaps between neighbouring sacks of that type, added up. So each gap counts exactly when both its sacks are in the bay. Adding or removing a sack at an end changes one gap, found with the previous or next array. Also, a gap inside a short bay is inside every longer bay around it, which makes the best last cut never move back as the end grows. So solve the middle end of each layer, then split the range of cuts between both halves. The bay pointers only travel a little per level.

## Writing The Solution

Read the input, call `beltLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:conveyor-belts-across-godown-b-run]]

The time complexity is O(k · n log n) and the extra space is O(n).

Common mistake: Recounting the bay from scratch inside divide and conquer, which brings back the square cost.

**Write the cost as a sum over pairs, and both moving it and trusting the cut become easy.**
