## Problem

**Add the fewest one-way trips so that one closed round can drive every trip once.**

```text
Input   Output
8 5     4
1 2     1 3
2 1     4 5
3 4     7 1
5 6     6 5
5 7
```

There are three groups of transfers: branches 1 and 2, branches 3 and 4, and branches 5, 6 and 7. The first group is balanced and still needs one extra trip. The second needs one and the third needs two, so the answer is 4.

## Understand The Problem

- A closed round leaves every branch as often as it enters it.
- Branches that share no transfer, directly or through others, form separate groups.
- Branches with no transfer do not count.

> **Note:** A balanced group still needs one trip out and one trip in, or the van can never leave it.

## Coming Up With The Solution

### Example 1: two open chains

Take transfers 1→2, 2→3 and 4→5. Branch 3 receives more than it sends and branch 1 sends more. In the second group branch 5 needs to send and branch 4 needs to receive. Link 3 → 4 and 5 → 1. Both groups are joined and every branch is balanced, with 2 trips.

**Why this example?** Balancing each chain alone would take 2 trips and leave two rounds; the ring takes 2 trips and gives one.

### Brute force

Try every set of 0, then 1, then 2 extra trips. The number of sets explodes.

### Optimal

A closed round exists when every branch has as many arrivals as departures and all trips are connected. A branch with more arrivals needs extra departures, and a branch with more departures needs extra arrivals. With several groups, each needs at least one extra departure, so the answer is at least the sum over groups of max(1, its missing departures). To reach it, send one trip from each group to the next in a ring, starting at a branch that needs a departure (any branch in a balanced group) and ending at one that needs an arrival. Then pair what is left. With one group, only pair.

## Writing The Solution

Read the input, call `addTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:branch-van-one-round-fewest-ne-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: balancing the branches and forgetting that the transfers may be in separate groups.

**A closed round needs balance and connection; fix both with the same new trips.**
