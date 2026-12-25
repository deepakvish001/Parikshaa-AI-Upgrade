## Problem

**Light kilns for the most bricks, where each lit kiln has at most one lit neighbour.**

```text
Input       Output
5           24
2 7 7 5 5
1 1 2 3
```

The five kilns form one line: 4, 2, 1, 3, 5. Leaving kiln 1 cold lets two separate lit pairs burn, for 24 bricks.

## Understand The Problem

- Neighbours are kilns with a direct path between them.
- The rule limits only lit kilns. A cold kiln may have any number of lit neighbours.
- Lit kilns can form pairs, but never a group of three.

> **Note:** Lighting two neighbours is allowed here, so choosing only kilns that do not touch loses bricks.

## Coming Up With The Solution

### Example 1: a line of four kilns

Take a line with 3, 4, 4, 3 bricks. All four cannot burn, because a middle kiln would touch two fires. Kilns 1, 2 and 4 give 10. Kilns 2 and 3 give only 8. So the answer is 10.

**Why this example?** The best choice uses a pair at one end and a single kiln at the other.

### Brute force

Try every set of kilns and count lit neighbours. With 100000 kilns that is impossible.

### Optimal

For each kiln keep three totals for its subtree: off, alone (lit, no lit child) and pair (lit, one lit child). An off parent takes the largest of the three from a child. A lit parent with no lit child takes only off children. To become a pair it takes exactly one child in the alone state, and off from all others. So while merging a child: pair = max(pair + off[child], alone + alone[child]). Fill from kiln n down to kiln 2.

## Writing The Solution

Read the input, call `mostBricks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brick-kilns-one-lit-neighbour-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining a lit parent to a child that already has a lit child. That child would then have two lit neighbours.

**When a rule allows a limited number of chosen neighbours, the state counts how many are used.**
