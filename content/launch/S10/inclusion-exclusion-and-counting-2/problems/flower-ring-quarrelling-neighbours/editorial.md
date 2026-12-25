## Problem

**Count the plantings of a numbered ring in which no harmful pair are neighbours.**

```text
Input   Output
5 2     20
1 2
2 3
```

The sets of pairs are empty, {1-2}, {2-3} and both. They give 120, 60, 60 and 20 rings, so the answer is 120 - 120 + 20 = 20.

## Understand The Problem

- Spots are numbered, so rotations count separately.
- There are at most 18 pairs, but up to 100000 plants.
- A pair is bad only as neighbours.

> **Note:** Inclusion-exclusion: add the rings where a chosen set of pairs are all neighbours, with sign (-1)^size.

## Coming Up With The Solution

### Example 1: two pairs that form one chain

With n = 6 and pairs 1-2 and 2-3 both chosen, plants 1, 2, 3 form one block in the order 123 or 321. There are 4 blocks, so 6 · 3! = 36 places, times 2 is 72 rings.

**Why this example?** A chain of two pairs has 2 orders, not 4.

### Brute force

All n! orders. Already at n = 12 that is about half a billion.

### Optimal

For a chosen set S, every plant can have at most two chosen partners, else S is impossible. A closed loop is impossible unless it holds all n plants; then there are 2n rings. Otherwise S forms chains. With j = |S| there are n - j blocks, c of which are chains of two or more plants. The blocks fill the numbered ring in n · (n - j - 1)! ways and each chain has 2 directions. Walk the subsets by recursion with a union find that can be undone, so each step is cheap.

## Writing The Solution

Read the input, call `countRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flower-ring-quarrelling-neighb-run]]

The time complexity is O(n + 2^m) and the extra space is O(n + m).

Common mistake: multiplying by 2 for each pair instead of each chain.

**With few restrictions, enumerate which ones are broken.**
