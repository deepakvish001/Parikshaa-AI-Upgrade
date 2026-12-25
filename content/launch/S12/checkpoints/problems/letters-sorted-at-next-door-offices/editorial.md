## Problem

**Find the fewest minutes in which all ballots can be sorted, with each ballot going at most one office away.**

```text
Input      Output
4          5
12 0 4 3
1 2 0 1
```

There are 19 ballots. The clerks that matter are at offices 1, 2 and 4, four in all, so 4 minutes give only 16. 5 minutes work.

## Understand The Problem

- `x[i]` ballots start at office `i`, and `w[i]` clerks sit there.
- A ballot may be sorted at its own office or at a direct neighbour.
- `-1` means some ballots have no clerk within reach.

> **Note:** In `T` minutes office `j` can finish at most `w[j] × T` ballots, and any split up to that number is possible.

## Coming Up With The Solution

### Example 1: two piles and two clerks

Take `x = 3, 3, 0` and `w = 1, 1, 0`. In 3 minutes office 1 does its 3, and office 2 does its own 3. In 2 minutes only 4 of 6 ballots can be done. So the answer is 3.

**Why this example?** It shows that the clerks within reach set the limit, not one office alone.

### Brute force

Every group of offices needs enough clerks around it, so take the largest ratio over all groups. There are 2 to the power `n` groups.

### Optimal

If `T` is enough, a bigger `T` is enough too, so binary search. For one `T`, walk from left to right. Office `j` first takes what is still left of office `j - 1`, because nobody later can. If that does not fit, `T` is too small. Then it takes its own ballots, and the rest of its room goes to office `j + 1`. At the end nothing may be left. The total number of ballots is a safe upper end; if even that fails, print -1.

## Writing The Solution

Read the input, call `leastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:letters-sorted-at-next-door-of-run]]

The time complexity is O(n log S), S is the total number of ballots and the extra space is O(1).

Common mistake: letting an office serve its own ballots first. Its left neighbour then loses its last chance.

**On a line, serve first whoever has the fewest chances left.**
