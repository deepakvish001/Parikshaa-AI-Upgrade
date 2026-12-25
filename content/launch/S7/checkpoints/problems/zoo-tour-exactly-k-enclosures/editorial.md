## Problem

**Choose exactly k enclosures, joined to the gate, with the best joy minus walking.**

```text
Input        Output
5 3          17
2 1 9 20 4
1 2
1 3
2 1
3 5
```

Visiting 1, 2 and 4 gives 23 joy for 6 metres, so 17. The other allowed choices give 2 and -1.

## Understand The Problem

- The visited enclosures always form one connected group with the gate.
- Every path in the group is walked twice.
- The count k includes the gate.

> **Note:** Because the walk must return, each path used costs exactly twice its length, whatever the order of visits.

## Coming Up With The Solution

### Example 1: a gate with two paths

The gate has joy 1 and two neighbours: A with joy 10 and path 2, B with joy 7 and path 1. With k equal to 2, A gives 1 + 10 - 4 = 7 and B gives 1 + 7 - 2 = 6. So A is chosen.

**Why this example?** The larger joy wins here, but a longer path can turn the choice around.

### Brute force

Try each set of k enclosures and keep only the connected ones. The number of sets grows like n choose k, far beyond any limit.

### Optimal

For each enclosure store the best score when exactly c enclosures of its subtree are visited, the enclosure itself included. It starts with c equal to 1. Handle enclosures from the largest number down, so a child is finished before its parent. To merge a child, try every split between what the parent already has and what comes from the child, and subtract twice the path length. Not using the child keeps the old value. Cap the table at k and at the subtree size, which keeps the total work about n times k.

## Writing The Solution

Read the input, call `bestTour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-tour-exactly-k-enclosures-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: charging a path only once, or looping over all n counts for every child.

**On a tree with a count limit, merge child tables one by one.**
