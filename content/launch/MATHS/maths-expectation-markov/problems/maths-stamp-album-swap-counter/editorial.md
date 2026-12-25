## Problem

**Find the average number of packets needed to complete the album when spares can be traded.**

```text
Input     Output
4 2 0 0   911482886
```

With nothing held, the first packet is new. After that each packet is a spare with chance (designs held) / 4. Filling E(i, j) backwards from the finished states gives the printed residue.

## Understand The Problem

- A trade needs d spares and gives a design that is really missing.
- She stops as soon as the pending trades would finish the album, so she trades only at the end.
- h and r describe the start.

> **Note:** The states reached are (i, j) with i ≤ n and j below d × (n − i).

## Coming Up With The Solution

### Example 1: two designs, two spares a trade

Take n = 2 and d = 2 from an empty album. One packet gives the first design. From (1, 0), a packet is new or a spare with chance 1/2 each. E(1, 1) = 1, because either result finishes. So E(1, 0) = 1 + 1/2 = 3/2, and the total is 5/2.

**Why this example?** It shows one state that finishes on either outcome and one that does not.

### Brute force

Remembering which designs are held gives up to 2^n albums, and recursing on the counts without storing results is exponential too. Both fail for n = 1000.

### Optimal

All missing designs look alike, so only i (designs) and j (spares) matter. From (i, j) one packet is paid. It is a spare with chance i/n, giving (i, j+1), and new with chance (n − i)/n, giving (i+1, j). By the law of total expectation, E(i, j) = 1 + (i/n) E(i, j+1) + ((n − i)/n) E(i+1, j). E is 0 when i + floor(j/d) ≥ n. Each step raises i + j, so there is no cycle and no equation to solve. Go from i = n − 1 down to h, and in each row from j = d(n − i) − 1 down to 0. Only the previous row is needed. All divisions are by n, so one modular inverse is enough.

## Writing The Solution

Read the input, call `expectedPackets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-stamp-album-swap-counter-run]]

The time complexity is O(n² · d) and the extra space is O(n · d).

Common mistake: Trading as soon as d spares exist. That raises i early and changes the chances of later packets.

**When every step moves the state forward, expected values fill like an ordinary DP, from the end.**
