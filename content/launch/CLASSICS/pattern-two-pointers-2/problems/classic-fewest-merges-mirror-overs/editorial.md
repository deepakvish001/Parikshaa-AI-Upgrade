## Problem

**Find the fewest merges of neighbours that make the row read the same both ways.**

```text
Input         Output
6             2
5 2 3 1 4 5
```

The ends 5 and 5 match. Then 2 is smaller than 4, so it takes in 3 and becomes 5. Now 4 is smaller than 5, so it takes in 1 and becomes 5. Two merges.

## Understand The Problem

- A merge always replaces two neighbours, so every block of the result is a run of the original blocks.
- All values are positive, so a block only grows.
- The answer is at most `n - 1`, when everything becomes one block.

> **Note:** Fewer merges means more blocks left in the final row.

## Coming Up With The Solution

### Example 1: a short row with uneven ends

Take `4, 1, 2, 3, 4`. Both ends are 4, so match them. Inside are `1, 2, 3`: 1 is smaller than 3, so merge 1 and 2 into 3. Now 3 and 3 match. One merge in total.

**Why this example?** It shows both moves: matching equal ends and growing the smaller side.

### Brute force

Try every way of cutting the row into neighbouring groups and test whether the sums form a palindrome. There are `2^(n-1)` cuts, so only tiny rows work.

### Optimal

Keep a sum at each end. If the left sum is smaller, its block cannot be final, because the block opposite is at least the right sum and values only grow. So merge the next block into it. Do the same on the right. When the sums are equal, that pair is done, so step both pointers in and start new sums. Each step moves a pointer, so it is O(n).

## Writing The Solution

Read the input, call `fewestMerges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-merges-mirror-o-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping the sums in a 32-bit integer or in a float.

**With positive numbers, the smaller end must always grow first.**
