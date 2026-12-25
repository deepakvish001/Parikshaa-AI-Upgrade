## Problem

**Count the first cuts after which the other guard is in a losing position.**

```text
Input   Output
4       1
1 2
2 3
1 4
```

The chain through box 2 has number 2 and the single wire has number 1, so box 1 has 3. Cutting wire 2-3 shortens the chain to 1, and 1 XOR 1 = 0.

## Understand The Problem

- A cut removes the whole piece that hangs below the wire.
- A first cut wins when the position it leaves is losing for the other guard.
- The wires are given in any order and direction.

> **Note:** Pieces that hang separately at the panel are independent games, so their numbers combine by XOR.

## Coming Up With The Solution

### Example 1: a fork and a single wire

Box 2 hangs from box 1 and has two leaves. Its number is 1 XOR 1 = 0, so it adds 1 to box 1. A second single wire at box 1 also adds 1, and box 1 gets 0: Balwant has no winning cut here.

**Why this example?** It shows that a big branch can be worth exactly as much as one wire.

### Brute force

Search every position of the game as a set of wires. There are up to 2 to the power 50000 of them.

### Optimal

A branch that starts with one wire is worth the number below it plus 1, and branches at one box combine by XOR. A cut wins when box 1 becomes 0. Start with need 0 at box 1. For a child, `rest` is the parent's number without this child. If `rest` equals the need, cutting this wire wins. Otherwise the child must become (need XOR rest) minus 1, if that is not negative. One pass down answers for all wires.

## Writing The Solution

Read the input, call `winningCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-guards-cut-alarm-wires-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: recomputing the path to box 1 for every cut. A long chain makes this quadratic.

**Ask each node what value it must get, not what every cut does.**
