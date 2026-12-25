## Problem

**Add as few drops as possible so that the whole strip can be emptied by sips on neighbouring cells.**

```text
Input       Output
5           5
2 5 1 4 1
```

The pairs need 2, 3, 0 and 4 sips. That uses 18 drops and 13 are there, so 5 are added.

## Understand The Problem

- A sip belongs to one neighbouring pair and takes 2 drops in all.
- After adding, every cell must hold exactly the number of sips it takes part in.
- The answer can be far larger than 32 bits.

> **Note:** Adding drops is free in position: only the total matters.

## Coming Up With The Solution

### Example 1: a big cell at the end

Take 1, 0, 3. The first pair needs 1 sip. The middle cell has nothing left to ask, so the second pair gets 0. The last cell needs 3 from that pair, so it rises to 3. In total 4 sips use 8 drops, and 4 were there, so 4 are added.

**Why this example?** It shows that the last cell has only one neighbour and can raise the last pair.

### Brute force

Try every number of sips for every pair with a DP. With values up to 10^9 this is impossible, but it checks small cases.

### Optimal

Decide the sips `x[i]` of each pair. Cell `i` needs `x[i-1] + x[i] ≥ a[i]`, and then we fill it up to exactly that sum. The added drops are `2 · sum(x) − sum(a)`, so we want the smallest sum of `x`. Going left to right, pair `i` must give at least `a[i] − x[i−1]`. Giving exactly that is best, because any extra sip moved to the right pair helps the next cell just as much or more. The last cell only raises `x[n−1]` if needed.

## Writing The Solution

Read the input, call `dropsToAdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:comb-strip-emptied-two-at-a-ti-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: subtracting and adding cells in turn and taking the absolute value. A pair cannot give a negative number of sips.

**Count how often each pair is used, not where each drop goes.**
