## Problem

**Cut the pile into bundles of at most `L` slips and get the most points minus cost.**

```text
Input         Output
6 4 1         3
1 2 1 1 3 2
```

The cut `1 2 | 1 | 1 3 2` earns 2, 1 and 3 points and costs 3, so the total is 3.

## Understand The Problem

- A meter scores in a bundle only if it has one slip there.
- A bundle never holds more than `L` slips.
- The answer may be negative when the cost is high.

> **Note:** The last bundle is decided by its start, so the dp looks over the last `L` starts.

## Coming Up With The Solution

### Example 1: one meter seen three times

Slips of meter 5 are at places 1, 3 and 6. When place 6 arrives, bundles starting after place 3 gain a point. Bundles starting after place 1 but not after 3 already held one slip of this meter and now hold two, so they lose it. Bundles starting earlier held two and stay at zero.

**Why this example?** It shows why only two ranges of starts change.

### Brute force

For every end, try every start and count the meters. With 40000 slips this is about 800 million steps.

### Optimal

Keep, for every start `j`, the value `dp[j] + points of slips j+1..i`. Put `dp[i-1]` at start `i-1`. Then slip `i` of meter `m` adds 1 to starts from the last place of `m` up to `i-1`, and takes 1 from starts from the place before that up to the last place minus one. `dp[i]` is the maximum over the last `L` starts minus `F`. A lazy segment tree does both in O(log n).

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:complaint-slips-cut-into-bundl-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking 1 from all starts before the last place, which punishes a meter again and again.

**When a score depends on a count, look at which starts move to a new count.**
