## Problem

**For each animal and each of its two vets, say whether some largest assignment uses that pair.**

```text
Input   Output
4 4     11
1 2     11
2 3     11
3 1     01
3 4
```

Vets 1 to 4 have 4 animals, so all of them are busy. Vet 4 has only the last animal, so vet 3 can never take it.

## Understand The Problem

- `u_i` and `v_i` are the only vets for animal `i`.
- A character is `1` if at least one best plan uses that pair.
- Every animal has at least one `1`.

> **Note:** The vets are points and the animals are edges, and two edges may join the same two points.

## Coming Up With The Solution

### Example 1: a chain that leads into a double edge

Take vets 1, 2, 3 with animals 1-2, 2-3, 2-3. There are 3 vets and 3 animals, so all vets work. Vet 1 has only the first animal. So animal 1 goes to vet 1, and vet 2 cannot take it. The two other animals can be swapped between vets 2 and 3.

**Why this example?** One side of the first edge is a lonely vet, which is the smallest possible tree, while the double edge is no bridge.

### Brute force

Try all 3^m plans and keep the largest ones. It only works for about ten animals.

### Optimal

In a connected group with V vets and E animals the best plan has min(V, E) operations. If E < V, the group is a tree with one spare vet, which can be any vet, so every choice works. If E ≥ V every vet is busy. Giving edge e to vet x is possible unless the other side of e, after e is removed, is cut off from x and is a tree: it then has one edge too few. So only bridges matter. One depth-first search gives the low values and the number of vets and edges of every subtree, and both sides of each bridge follow by subtraction.

## Writing The Solution

Read the input, call `vetChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-vet-can-take-animal-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using the parent vet instead of the parent edge in the search, which turns double edges into bridges.

**Model two choices as an edge, then count vets and animals on each side.**
