## Problem

**Keep every formula true after a change, with no cell computed twice and no watcher seeing a half-done sheet.**

```text
Input                    Output
7                        - | -
set a1 5                 b1 | -
formula b1 sum 2 a1 a2   c1 | -
formula c1 sum 1 b1      b1 c1 | c1=7/a1=7
watch c1 a1              loop - | -
set a1 7                 7
formula a1 sum 1 a1
value c1
```

The new a1 moves b1, and b1 moves c1. The watcher of c1 is told once, at the end.

## Understand The Problem

- Inputs and users are the two ends of one link, so one method, `follow`, changes both.
- A cell is an observer of its inputs and is itself observed by its users.
- The cells behind a cell are exactly those it must not use as an input.

> **Note:** When a reader sees some cells new and others old, people call it a glitch. The second pass over the watchers rules it out.

## Coming Up With The Solution

### Example 1: the cost of a school trip

The bus costs 40 for each child, the food 10 for each child, and the total adds both. The number of children goes from 2 to 3. If the bus tells the total at once, the total is 120 + 20 = 140, then 150 when the food follows. In the right order bus and food come first, and the total is computed once: 150.

**Why this example?** The total has two ways back to the same cell, and the wrong 140 is what a careless watcher would see.

### Brute force

Compute all formulas again until nothing moves. It ends with the right numbers, but the count of computing grows with the sheet and not with the change.

### Optimal

Walk from the changed cell over the users, depth first, and turn the finishing order round: every input now stands before its users. Go along it once. Compute a cell only if one of its inputs is among the changed ones. Then sort the changed cells and tell their watchers. The same walk finds loops before anything is touched.

```text
   Sheet ----------> Cell ------------------>  «interface»
   setNumber   0..*   value, inputs    0..1     Formula
   setFormula         users                   inputs, compute
   value, watch        |   |  ^                    ^
                       |   +--+                    |
                       |   users: the cells    Recipe (the program's)
                       |   that watch this one
                       v 0..*
                   «interface» CellWatcher <--- Eye (the program's)
                     changed(cell, value)
```

## Writing The Solution

Make one `Sheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(reachable cells and links) for a change and the extra space is O(cells + links).

Common mistake: Letting `changed` of one cell call `compute` of the next directly. That is the plain observer, and it is fine for a chain, but a cell with two inputs is computed twice.

**When observers observe each other, first plan the order, then compute, then tell.**
