## Problem

**Find how many people can leave when trains have seats and groups have arrival times and a limit per train.**

```text
Input     Output
3 4       10
5 3 6 2
1 5 2
2 4 3
4 9 1
```

Groups 1 and 2 fit completely, 9 people. Group 3 can send 1 person into train 4. The answer is 10.

## Understand The Problem

- A person of group `i` can use only trains from `a_i` on.
- `w_i` limits one group in one train, so a train may leave with empty seats.
- Nobody has to leave; we only count those who do.

> **Note:** 30000 groups and 2500 trains make up to 75 million pairs.

## Coming Up With The Solution

### Example 1: two trains with 5 and 1 seats, one group of 9 with limit 2

Pay both trains: 6. Pay only train 2: 1, and the group pays 2 for train 1, so 3. Pay none: min(9, 4) = 4. The cheapest is 3, and really 2 + 1 people leave.

**Why this example?** The cheapest cut pays the small train and lets the limit guard the big one.

### Brute force

A flow over all pairs needs up to 75 million edges, far too much memory and time.

### Optimal

The largest flow equals the cheapest cut. In a cut each train is paid (cost `s_j`) or unpaid. A group then pays `min(d, w · k)`, where k is the number of unpaid trains from its arrival on. Go from the last train to the first with `best[k]`. A train adds its seats, or moves k up by one. Groups that arrive here add `min(d, w · k)` to every k. Each such line bends at most twice, so a difference array adds all of them in one pass.

## Writing The Solution

Read the input, call `mostPassengers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-trains-after-the-final-run]]

The time complexity is O(m^2 + n) and the extra space is O(m + n).

Common mistake: boarding the largest group first. A small limit makes a small group urgent.

**When the network is too big, describe its cut and let a DP find it.**
