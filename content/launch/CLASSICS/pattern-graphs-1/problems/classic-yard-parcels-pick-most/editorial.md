## Problem

**Find the most parcels that can be picked up, one at a time, under the sharing rule.**

```text
Input   Output
5       3
1 1
1 2
2 2
3 4
3 5
```

Parcels `1 1`, `1 2` and `2 2` hang together through row 1 and column 2. Parcels `3 4` and `3 5` share row 3. Two groups leave two parcels on the floor.

## Understand The Problem

- Sharing a row or a column links two parcels.
- A link can pass through several parcels, forming a group.
- The last parcel of a group can never be picked up.

> **Note:** A parcel alone in its row and column is its own group and stays. So only the count of groups is needed, not the order.

## Coming Up With The Solution

### Example 1: a bent line of parcels

Put parcels at `2 2`, `2 6` and `7 6`. The first two share row 2 and the last two share column 6, so all three form one group. Pick up `2 2` first, then `7 6`. One parcel stays, so the answer is 2.

**Why this example?** The two end parcels share nothing, yet they belong to the same group.

### Brute force

Try each parcel that may be picked now and solve the rest, remembering every set of parcels. There are 2 to the power `n` sets, so it works only for about 20 parcels.

### Optimal

Within one group, draw links as a tree from one parcel. Picking the leaves first always leaves a partner, so only the root stays. No parcel in another group can ever help. So the answer is `n` minus the number of groups. To find groups, make a node for each row and each column, and join the two nodes of every parcel. Keep row nodes and column nodes apart, even when the numbers are equal.

## Writing The Solution

Read the input, call `mostRemovable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-yard-parcels-pick-most-run]]

The time complexity is O(n · α(n)) and the extra space is O(n).

Common mistake: using the raw numbers for rows and columns together, which merges row 5 with column 5.

**Each group gives up all but one.**
