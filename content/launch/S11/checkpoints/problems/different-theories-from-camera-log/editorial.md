## Problem

**Count the different lists of codes you can read from the log without two equal neighbours.**

```text
Input     Output
4         5
1 2 1 1
```

For `1 2 1 1` the lists are `1`, `2`, `1 2`, `2 1` and `1 2 1`. The list `1 1` is not allowed.

## Understand The Problem

- You keep entries in their order; they need not be next to each other in the log.
- The same list of codes counts once, however it is picked.
- At least one entry is kept.

> **Note:** The answer is taken modulo 1000000007, so keep every step inside that range.

## Coming Up With The Solution

### Example 1: a short log with a returning code

Take the log `2 3 2`. After `2` there is one theory, `2`. After `3` the theories are `2`, `3` and `2 3`. At the last `2`, the lists ending in 2 are `2`, plus every list ending in another code followed by 2, which gives `2`, `3 2` and `2 3 2`. The total is 5.

**Why this example?** The code 2 comes back, and the old group of lists ending in 2 is replaced, not added to.

### Brute force

Try every way of keeping entries and put the lists in a set. It doubles with every entry, so it only works for about 20 entries, not 100000.

### Optimal

Sort the lists by their last code and let `end[c]` be how many end with `c`. When the log shows `c`, a list ending in `c` is either just `c`, or a list ending in a different code with `c` added. Every such list built earlier is still available, so the new `end[c]` is `1 + total - end[c]`. It contains all old lists of the group, so it replaces the old value. Update the total by the difference.

## Writing The Solution

Read the input, call `countTheories`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:different-theories-from-camera-run]]

The time complexity is O(n) and the extra space is O(number of codes).

Common mistake: Adding the new value to the old group, which counts the same list twice.

**For different subsequences, group by the last value and rebuild that group each time it appears.**
