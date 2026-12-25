## Problem

**Carry out trips that swap the overloaded transformers of a range, at most k of them, and report count and total load.**

```text
Input       Output
5 3         2 16
7 2 9 8 4   1 8
2 1 5 4 2   1 4
2 1 5 4 5
2 1 5 3 1
```

The first trip meets 7 and 9 before 8, and has only 2 spares. So 8 waits for the next trip.

## Understand The Problem

- A type 1 event sets one load.
- A trip swaps only loads strictly greater than `x`, from left to right.
- A swapped place keeps load 0 until a type 1 event changes it.

> **Note:** A trip can be long while it swaps nothing, so walking the road is wasteful.

## Coming Up With The Solution

### Example 1: six places

Take loads 3, 8, 1, 9, 9, 2 and a trip over all of them with limit 5 and 2 spares. The first value above 5 is 8 at place 2. The next is 9 at place 4. The spares are gone, so place 5 stays. The answer is 2 and 17.

**Why this example?** It shows the search starting again after each swap, and a stop because of spares.

### Brute force

Walk the range for every trip. That is 20000 places for up to 20000 trips, 400 million steps.

### Optimal

Keep the maximum of every block. To find the first place from `l` with load above `x`, start at that leaf. While the block's maximum is at most `x`, move to the block on its right, climbing up where possible. Then go down, taking the left child if its maximum is above `x`. Swap that place by setting it to 0, and search again from the next place. A place can be swapped only once after it gets a load, so all trips together make at most `n + q` swaps.

## Writing The Solution

Read the input, call `vanVisits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-van-spare-transformers-run]]

The time complexity is O((n + q) · log n) and the extra space is O(n).

Common mistake: forgetting that a swap changes the tree. The same transformer would be counted again.

**When each element can be removed only a few times, visit them one by one and skip the rest with a tree.**
