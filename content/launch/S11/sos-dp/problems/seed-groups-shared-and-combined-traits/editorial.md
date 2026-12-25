## Problem

**For each order count the non-empty groups with AND exactly x and OR exactly y.**

```text
Input   Output
3 4 2   2 1 1 1
1 3 2
0 3
1 3
3 3
1 1
```

The packets are 1, 3 and 2. To get shared 0 and combined 3, the group needs both nutrients somewhere and none everywhere. Packets 1 and 2 do this, and so do all three.

## Understand The Problem

- `x` is the AND of the group and `y` is its OR.
- A group needs at least one packet.
- The count is taken modulo 1000000007, but the powers of 2 use the real number of packets.

> **Note:** When x has a bit outside y, no group can match.

## Coming Up With The Solution

### Example 1: one nutrient and three packets

Take packets 1, 1, 0. All groups: 7. Groups where no packet has the nutrient: 1. Groups where all have it: 3. So mixed groups are 7 - 1 - 3 = 3.

**Why this example?** It shows the one subtraction that the whole solution repeats for every nutrient.

### Brute force

Try every group of packets. With 100000 packets that is impossible. Even an inclusion and exclusion for each order costs 3^12 per order.

### Optimal

For each nutrient a matching group is in one of three states: none, all, mixed. A packet pattern with none or all is easy: a group fits when each packet fits, so count the packets c and take 2^c - 1. Build c for all 3^m patterns of none, all and free by adding the none and all entries into the free one. Then turn every free digit into mixed by subtracting the none and all entries. Each order is one lookup.

## Writing The Solution

Read the input, call `exactGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seed-groups-shared-and-combine-run]]

The time complexity is O(3^m · m + n + q) and the extra space is O(3^m).

Common mistake: subtracting only the groups with none, and keeping those where all have the nutrient.

**Fixing both AND and OR means three states per bit, so think in base 3.**
