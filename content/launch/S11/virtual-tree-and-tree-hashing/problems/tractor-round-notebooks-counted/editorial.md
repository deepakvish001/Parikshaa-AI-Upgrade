## Problem

**Count the different `D`/`U` strings that a full round from the depot can write.**

```text
Input       Output
6           3
1 1 2 3 1
```

At the depot there are 3 branches and two of them look the same, so there are 3!/2! = 3 orders. No other junction has a choice.

## Understand The Problem

- The tractor's choice is only the order of branches at each junction.
- Two orders can write the same string, and then they are one notebook.
- The answer is printed modulo `1000000007`.

> **Note:** Junction numbers never appear in the notebook, so only shapes matter.

## Coming Up With The Solution

### Example 1: two levels of choice

The depot has two branches, and each is a track to a junction with two more dead-end tracks. Inside each branch those two tracks look the same, so there is 1 order. The two branches look the same too. The answer is 1. Add one track to the bottom of one of the four and the count grows.

**Why this example?** Equal branches can sit deep in the tree and still make whole branches equal higher up.

### Brute force

Try every order everywhere and collect the strings in a set. A junction with 12 branches already has almost half a billion orders.

### Optimal

A branch writes `D`, then the strings of its own branches in some order, then `U`. Two branches of different shape can never write the same string, and two of equal shape write the same set. So at a junction with `c` branches the different arrangements of shapes number `c! / (m1! · m2! · ...)`, where `m` counts equal shapes, and the choices inside branches multiply independently. To compare shapes, go from the last junction to the first: sort the shape numbers of the children and look the list up in a map, giving a new number to a new list. Multiply `i / run` while walking the sorted list, with inverses precomputed.

## Writing The Solution

Read the input, call `countRecords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tractor-round-notebooks-counte-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating branches with equal size and height as equal. They can still be built differently.

**Give equal shapes equal numbers, and counting orders becomes counting permutations of a multiset.**
