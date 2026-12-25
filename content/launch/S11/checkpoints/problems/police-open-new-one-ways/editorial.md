## Problem

**Find the fewest new one-way streets after which one walk can use every street exactly once.**

```text
Input   Output
8 7     3
1 2
1 3
4 5
5 4
6 7
7 8
8 6
```

One group has a surplus of 2 and two groups are circles. The costs are 2, 1 and 1, and one is saved because the walk may stay open: 3.

## Understand The Problem

- The walk may start and end anywhere, but cannot jump.
- New streets must be walked too.
- Junctions without a street are ignored.

> **Note:** A group means streets that touch each other when directions are ignored.

## Coming Up With The Solution

### Example 1: a fork and a separate circle

Streets 1 to 2 and 1 to 3 form one group: junction 1 has two more streets out than in, a surplus of 2. Streets 4 to 5 and 5 to 4 form a circle with surplus 0. The costs are 2 and 1, total 3, minus 1 gives 2. For example, add 2 to 4 and 4 to 1: then the walk 1, 2, 4, 5, 4, 1, 3 uses every street once.

**Why this example?** The fork needs returns and the circle needs to be reached, and one street can do both.

### Brute force

Try adding 0, 1, 2, ... streets in every way and check. It grows exponentially and only works for tiny cases.

### Optimal

A walk that uses every street exists when the streets form one group and the total surplus (sum of positive out-minus-in values) is at most 1. First make a closed walk: every junction must be balanced and everything connected. A group with surplus `s > 0` needs exactly `s` new streets leaving its junctions that have too many incoming ones. These can lead into other groups, so they also link the groups in a ring. A balanced group needs one new street to join the ring. So the closed cost is the sum of `max(1, s)` over groups. An open walk may leave out any one of these streets, so subtract 1. When the whole market is one balanced group, this gives 1 - 1 = 0.

## Writing The Solution

Read the input, call `newStreets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:police-open-new-one-ways-run]]

The time complexity is O((n + m) · α(n)) and the extra space is O(n).

Common mistake: Adding the number of groups minus one on top of the surplus, which counts linking twice.

**Balance fixes can also be the links between groups.**
