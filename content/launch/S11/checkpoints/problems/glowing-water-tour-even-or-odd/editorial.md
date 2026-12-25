## Problem

**For each tour find the largest XOR of a walk from a to b with the asked parity.**

```text
Input   Output
3 3 4   0
1 2 1   7
2 3 2   6
3 1 4   1
1 1 0
1 1 1
1 2 0
1 2 1
```

The triangle has XOR 7 and 3 passes, so it changes both the glow and the parity together. Going along a pipe and back changes neither. So from 1 to 1 the even glow is 0 and the odd glow is 7, and from 1 to 2 they are 6 and 1.

## Understand The Problem

- A walk may repeat anything, so dead ends can be visited and left again, at no cost in glow.
- The parity of the number of passes is part of the state.
- `-1` means that the two states are not connected.

> **Note:** A walk that goes through a pipe and straight back adds 2 passes and XOR 0.

## Coming Up With The Solution

### Example 1: a single pipe

One pipe with dye 5 between pools 1 and 2. The states (1, even) and (2, odd) are joined, and so are (1, odd) and (2, even). So from 1 to 2 only an odd tour exists, with glow 5.

**Why this example?** The doubled graph splits into two parts, which is exactly the -1 case.

### Brute force

Search all triples of pool, parity and glow from the start. The number of glows can be about a billion.

### Optimal

Build the graph on states (pool, parity): a pipe joins (u,0) with (v,1) and (u,1) with (v,0). Now the parity rule only says where the walk ends. In any graph, the XOR of walks from s to t is the XOR of one tree path combined with any set of cycle XORs of the component, because one can walk to a cycle, go round it and walk back. So run a search over the states, store `value` along the tree, and for every other edge put `value[x] ^ value[y] ^ w` into the basis of the component. For a tour, start with `value[s] ^ value[t]` and take basis vectors from the top bit down whenever they make it larger.

## Writing The Solution

Read the input, call `bestGlows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glowing-water-tour-even-or-odd-run]]

The time complexity is O((n + m + q) · 30) and the extra space is O(n + m).

Common mistake: Using one copy of every pool and checking the parity of a single path. An odd cycle changes the parity and adds its dye too.

**A condition on the parity becomes a second copy of the graph.**
