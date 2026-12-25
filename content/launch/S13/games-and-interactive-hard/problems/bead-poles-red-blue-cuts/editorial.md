## Problem

**For all pairs of bead poles, count who wins the cutting game.**

```text
Input       Output
5           6 2 2
0 0 1 3 2
RBRRB
```

In the order of strength the designs are BB, B, R, RR, RRR. A pair is a draw of forces when one is the opposite of the other: R with B, and RR with BB. Red beads win 6 other pairs and blue beads win 2.

## Understand The Problem

- A cut removes the bead and everything above it, so low beads matter most.
- Equal beads under two numbers are still two designs.
- The counts can pass 32 bits.

> **Note:** One player cuts only red, the other only blue. So one xor number per pole is not enough here.

## Coming Up With The Solution

### Example 1: B with three red beads on it, against R

Turn R around: it becomes B. Compare BRRR with B. The first bead is equal, then BRRR has red and B has ended. Red is higher, so Rani wins. The blue bead cancels the red pole, and the extra red beads stay as free moves for Rani.

**Why this example?** It shows that the shared bottom cancels and only the first difference decides.

### Brute force

Play every pair with all cuts. Even one tall pair costs cubic time, and there are 5 billion pairs.

### Optimal

If the poles are opposites, the second player copies each cut on the other pole and wins. Otherwise turn one around. While both still have the common bottom, copying keeps it balanced, so the first difference decides: red > ended > blue. This gives one order for all designs. Build a trie, merge equal designs, and count the designs standing before each node: blue branch, then the node, then red branch. Walk down again and keep for each node its opposite node. If the opposite leaves the trie, its place is fixed there and is the same for all nodes above. Rani wins with every design above that place. Remove pairs of a design with itself and halve.

## Writing The Solution

Read the input, call `polePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-poles-red-blue-cuts-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting red and blue beads. One low blue bead beats any number of red beads above it.

**When a game has a mirror strategy, cancel the common part and look at the first difference.**
