## Problem

**Find the cheapest way to tow the tanker from village 1 to village n with hops of at most w villages.**

```text
Input           Output
6 2             49
10 5 30 2 8 0
4 6 1 3 2 1
1 2 5 3 4 2
```

The tanker stops at villages 2 and 4 before reaching 6. Every hop is at most 2 long, and no other choice beats 49.

## Understand The Problem

- The price of a hop uses the fee and rate of its start and the load of its end.
- Skipped villages cost nothing.
- The last hop must end exactly at village n.

> **Note:** Rates and loads go up and down freely, so neither the lines nor the queries are sorted.

## Coming Up With The Solution

### Example 1: two possible last stops

Say village 2 has `dp = 10`, fee 1 and rate 5, village 3 has `dp = 14`, fee 2 and rate 1, and village 4 has load 3. Through village 2 it is `11 + 5*3 = 26`. Through village 3 it is `16 + 1*3 = 19`. The dearer start wins because of its low rate.

**Why this example?** It shows that the smallest `dp + fee` alone does not decide.

### Brute force

Try all of the last w villages for every village. With n = 40000 and w = 20000 this is about 600 million steps.

### Optimal

Each village j is the line `rate[j] * x + dp[j] + fee[j]`, and `dp[i]` is the lowest of the last w lines at `x = load[i]`. A Li Chao tree can add a line and can undo its latest changes, but cannot remove an old line. So use a queue of two trees. New lines go into the new tree. When the oldest line must leave and the old tree is empty, put all waiting lines into the old tree from newest to oldest, and empty the new tree. Now the oldest line is the latest change of the old tree, so one undo removes it. Each line is added at most twice.

## Writing The Solution

Read the input, call `cheapestTow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-towed-in-short-hops-run]]

The time complexity is O(n log L), L = the number of different loads and the extra space is O(n log L).

Common mistake: keeping only the line with the smallest start value, as in a sliding window minimum.

**When a structure can only undo, two of them can still act as a queue.**
