## Problem

**Turn row s into row t at the smallest cost using add, remove and swapping neighbours.**

```text
Input   Output
abcd    3
bacd
5 5 3
```

abcd and bacd differ only in the first two jars, so one swap for 3 is enough.

## Understand The Problem

- A wrong letter cannot be changed: it must be removed and the right one added, or swapped into place.
- A swapped pair is finished.
- The three costs may be very different.

> **Note:** State: how many jars of s and of t are done. Transition: remove, add, keep or swap at the end. Base case: an empty side needs only adds or removes.

## Coming Up With The Solution

### Example 1: two jars

Turn ab into ba with p = 4, q = 5 and w = 20. Swapping costs 20. Removing a and adding it after b costs 5 + 4 = 9, so the answer is 9.

**Why this example?** It shows that the swap is not always the cheaper way, even when it looks made for the job.

### Brute force

Try each choice from the ends and recurse without memory. With 1000 jars on each side this never finishes.

### Optimal

Let d[i][j] be the cost of turning the first i jars of s into the first j jars of t. Removing the last jar of s gives d[i−1][j] + q. Adding the last jar of t gives d[i][j−1] + p. Equal last letters can be kept at d[i−1][j−1]. If the last two letters of the prefixes are the reverse of each other, a swap gives d[i−2][j−2] + w. Three rows are enough.

## Writing The Solution

Read the input, call `shelfCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-shelf-swap-fix-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: allowing a replace step from the usual edit distance, which makes the answer too small.

**Change the operations and change the transitions, not the state.**
