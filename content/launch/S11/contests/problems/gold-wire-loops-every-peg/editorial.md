## Problem

**Pick the cheapest wire pieces so every peg has exactly two.**

```text
Input     Output
2 4       12
....
....
1 9 1
1 9 1
2 2 2 2
```

Two four-peg squares use the cheap pieces only, 6 each. The long loop would use the two pieces that cost 9.

## Understand The Problem

- Pegs are joined only to direct neighbours.
- Every piece is used at most once.
- Loops come by themselves: if every peg has two pieces, the wire splits into closed loops.

> **Note:** Cheap pieces taken first can leave a peg with no partner, so choices must be allowed to change.

## Coming Up With The Solution

### Example 1: a two by three board

With all six pegs present, the only loop goes round the outside, because two separate squares would need eight pegs. Its price is the sum of the six outside pieces.

**Why this example?** It shows that the shape can be forced by counting alone.

### Brute force

Try every set of pieces. A 20 by 20 board has 760 possible pieces, so this is hopeless.

### Optimal

Colour cells like a chessboard. Every piece joins a dark peg and a light peg. Give the source an edge of capacity 2 to each dark peg, each dark peg an edge of capacity 1 and cost equal to the price to each neighbouring light peg, and each light peg an edge of capacity 2 to the sink. A full flow gives every dark peg two pieces. It gives every light peg two only if both colours have the same count, so check that first. Repeatedly send one unit along the cheapest path, with potentials so Dijkstra works. The reverse edges let the flow undo an earlier choice. If the sink cannot be reached before the flow is full, print -1.

## Writing The Solution

Read the input, call `cheapestWire`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gold-wire-loops-every-peg-run]]

The time complexity is O(P · E log V), P = number of pegs and the extra space is O(R · C).

Common mistake: letting a piece carry 2 units, which makes a two-peg loop, or skipping the colour count.

**Exactly two at every cell of a bipartite graph is a flow.**
