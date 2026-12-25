## Problem

**Find the latest time to leave the clinic so that a tour that never re-enters a branch meets every deadline.**

```text
Input    Output
5        3
1 3 20
1 1 15
2 2 8
1 2 30
```

In sample 1 the branch of farm 2 takes 10 minutes there and back and must be entered by minute 3 of the trip. The branches of farms 3 and 5 are short and can wait. So the answer is 3.

## Understand The Problem

- The tape means every branch is done in one go.
- The round trip of a branch has the same length for every order inside it: twice the sum of its tracks.
- Only the latest possible arrival at the top of a branch matters to its parent.

> **Note:** The last branch at a place does not have to be left, but no deadline comes after it, so counting its return does no harm.

## Coming Up With The Solution

### Example 1: two branches at the clinic

One branch has latest departure 29 and round trip 2. The other has latest departure 21 and round trip 20. Order keys are 31 and 41, so the short one goes first, and the long one then starts 2 later: the answer is min(29, 21 - 2) = 19.

**Why this example?** The branch with the earlier latest departure is not the one to visit first.

### Brute force

Try every order of first visits that keeps the tape rule. A star with 15 farms already has more than 10^11 orders.

### Optimal

For a place, `latest` is the latest arrival that still works and `tour` is the round trip below it. A child branch starts no later than `latest[c] - w[c]` and lasts `tour[c] + 2·w[c]`. Order the children by the sum of these two and take the minimum of start limit minus time already used. Also cap it by the place's own deadline. Since `p_i < i`, a loop from `n` down to `1` sees children first.

## Writing The Solution

Read the input, call `latestStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:taped-tracks-latest-start-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sorting the branches by deadline alone, without their length.

**Turn each subtree into one job, then schedule the jobs.**
