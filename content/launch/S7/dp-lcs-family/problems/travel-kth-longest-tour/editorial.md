## Problem

**Among all different longest shared tours, return the k-th in alphabetical order.**

```text
Input   Output
abcd    acd
acbd
2
```

The lists are abcd and acbd. The longest shared tours have 3 cities, abd and acd. In alphabetical order abd is first, so the second is acd.

## Understand The Problem

- Tours are compared as strings, so one string counts once even if it can be picked in many ways.
- Only the longest length is allowed.
- k can be up to 10^12, so tours cannot be listed one by one.

> **Note:** The counts can be far larger than any integer type, so they are capped.

## Coming Up With The Solution

### Example 1: skipping a whole group

Suppose 5 longest tours start with a, 3 start with b, and we want the 7th. The first 5 are not it, so take k = 7 - 5 = 2 and look inside the b group. Now repeat the same choice for the next letter.

**Why this example?** It is the whole idea of finding the k-th without listing.

### Brute force

Keep the set of longest strings for every pair of positions and sort it. The sets can grow exponentially.

### Optimal

For a pair `(i, j)`, each next letter `c` is taken at its first place in both suffixes. That gives every string exactly once. Letter `c` is allowed if the longest length after it is one less than the length now. The count of `(i, j)` is the sum over allowed letters, capped above 10^12. Build the answer by trying letters from a to z: if k is larger than that letter's count, subtract it, else take the letter and jump.

## Writing The Solution

Read the input, call `kthTour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:travel-kth-longest-tour-run]]

The time complexity is O(26 · n · m) and the extra space is O(n · m + 26 · (n + m)).

Common mistake: adding the counts of up, left and diagonal cells, which counts routes, not strings.

**To find the k-th, count each branch and skip the whole ones.**
