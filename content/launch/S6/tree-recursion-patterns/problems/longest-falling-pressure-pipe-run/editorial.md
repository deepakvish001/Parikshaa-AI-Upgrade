## Problem

**Find the most joints on a path along which the pressure strictly falls from one end to the other.**

```text
Input           Output
7               5
5 3 8 2 4 7 9
```

From joint 9 the pressure goes 8, 5, 3, 2. The run climbs to the pump house and then goes down the other side.

## Understand The Problem

- A run may turn once, at its highest joint in the tree.
- Equal pressures break a run.
- The fall may be of any size.

> **Note:** The two sides of the turn need opposite directions: one falls going down and the other rises.

## Coming Up With The Solution

### Example 1: a turn below the pump house

Take `1 9 -1 5 20`. The joint with pressure 9 has pipes to 5 and 20. Going down from 9, pressure 5 falls and pressure 20 rises, so reading 20, 9, 5 is a falling run of 3 joints. The pump house has pressure 1, and 9 above it only rises, giving 1, 9, 20 with 3 joints. The answer is 3.

**Why this example?** The best runs include one that bends and one that goes straight down.

### Brute force

From every joint, keep stepping to a neighbour with lower pressure and count. It tries every run, and on a long line it is O(n^2).

### Optimal

Each joint reports two numbers to its parent: the longest chain going down from it with falling pressure, and the longest with rising pressure, both counting itself. A child's falling chain can extend only if the child is lower, and its rising chain only if the child is higher. At the joint, join a falling arm from one side with a rising arm from the other, add 1, and record the best. One visit each gives O(n).

## Writing The Solution

Read the input, call `longestFallingRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-falling-pressure-pipe-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: adding the longest arm of each side without checking directions. Two falling arms do not make one falling run.

**When direction matters, return one length for each direction.**
