## Problem

**Put fighting animals into two yards and make the sunny yard as large as possible.**

```text
Input   Output
8 6     3 4
1 2
1 3
1 4
5 6
6 7
7 5
```

The first group gives 3 sunny animals, the ring of three goes to the vet, and the lonely animal adds 1.

## Understand The Problem

- A group is one connected component.
- Two sides exist only if the group has no ring of odd length.
- The sides of different groups are chosen separately.

> **Note:** An animal with no fights is a group of one and is always sunny.

## Coming Up With The Solution

### Example 1: a star

Animal 1 fights 2, 3 and 4. The colours are 1 animal on one side and 3 on the other. Choose the side of 3 as sunny.

**Why this example?** The first animal's side is the smaller one here, so picking it blindly is wrong.

### Brute force

Spread labels for (animal, side) over all fights until nothing changes. A long chain needs tens of thousands of rounds.

### Optimal

For each unvisited animal search its group, giving neighbours the opposite side and counting both sides. If an edge joins equal sides, remember it but continue. At the end add the larger count to sunny, or the whole size to the vet.

## Writing The Solution

Read the input, call `splitYards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-two-yards-fighting-animals-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: stopping at the first clash and leaving part of the group unvisited.

**Each component is solved alone; then the answers add up.**
