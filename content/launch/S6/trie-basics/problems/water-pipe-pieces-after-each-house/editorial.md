## Problem

**After every connection or removal, print how many pipe pieces are in use.**

```text
Input   Output
5       3
+ abc   4
+ abd   3
- abc   5
+ xy    2
- abd
```

`abc` makes 3 pieces. `abd` shares `a` and `b` and adds one. Removing `abc` frees only its last piece.

## Understand The Problem

- A piece is one different beginning of some connected way.
- Houses with the same way count separately.
- A removal always names a connected house.

> **Note:** A node of the trie stands for one piece. It is in the ground while its count is above 0.

## Coming Up With The Solution

### Example 1: two houses on one road and a third near the tank

Connect `gali`, which needs 4 pieces. Connect `gaon`, which shares `ga` and adds 2, so 6. Connect `g`, which adds nothing. Now remove `gali`: only `l` and `i` go, leaving 4.

**Why this example?** The short way `g` adds no pipe, but it still counts as a user of the first piece.

### Brute force

Rebuild the set of all beginnings after each change. With 40000 changes this is billions of steps.

### Optimal

Keep a trie where each node has a count of the connected houses passing it. On `+`, raise the count along the way; each node that rises to 1 adds a piece. On `-`, lower the counts; each node that falls to 0 removes a piece. Print the running total after every change.

## Writing The Solution

Read the input, call `pipePieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-pipe-pieces-after-each-h-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: removing all letters of the way from the total, although other houses still use the first part.

**Count the users of every node, and watch only the moments a count becomes or stops being zero.**
