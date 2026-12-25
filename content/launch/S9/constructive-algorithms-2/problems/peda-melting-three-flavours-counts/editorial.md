## Problem

**Reach the wanted counts with the fewest melts and print the melts.**

```text
Input   Output
5 4 0   5
0 2 7   CPCCC
```

From 5, 4, 0 to 0, 2, 7 kesar loses 5, so at least 5 melts are needed, and 5 work.

## Understand The Problem

- A melt takes two different flavours and gives two of the third.
- The total never changes.
- A letter names the flavour that is made.

> **Note:** After a melt every count changes by −1 or +2, which are equal modulo 3, so all differences `start − end` must agree.

## Coming Up With The Solution

### Example 1: one blocked and one open target

From 3, 2, 0 to 0, 1, 4: the differences are 3, 1, −4, not equal modulo 3 as 0, 1, 2, so it is impossible. To 0, 2, 3 the differences are 3, 0, −3: m = 3 and the order C, P, C works.

**Why this example?** It shows the invariant rejecting one target and accepting a near one.

### Brute force

Search all count triples. There are about 10^10 of them at the limit.

### Optimal

In m melts, a flavour made t times ends at start − m + 3t. So a flavour with surplus start − end needs m at least that surplus, and m = largest surplus is reachable: then t = (m − surplus)/3 and that flavour is never made. It only goes down, so it stays present until the last melt. Make either other flavour whenever it is still owed and its inputs are there; you can never get stuck. The one exception: a start with a single flavour allows no melt at all.

## Writing The Solution

Read the input, call `meltPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:peda-melting-three-flavours-co-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: forgetting the start with a single flavour, or comparing negative remainders directly.

**First count how often each move happens, then worry about the order.**
