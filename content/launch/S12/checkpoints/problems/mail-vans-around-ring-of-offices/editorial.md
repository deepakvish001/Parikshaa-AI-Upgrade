## Problem

**After every change, find the most letters that the ring can sort.**

```text
Input     Output
3 2       5
6 0 0     2
2 3 5
3 1 1
1 6 2 3
2 0 0 3
```

At the start office 1 has 6 letters, counter 2 and a van of 3; office 2 has counter 3. After the first change, which sets office 1 to the same values, 2 + 3 = 5 letters are sorted. The second change closes the counter of office 2, so only 2 are left.

## Understand The Problem

- A van goes one step only, and always to the next office on the ring.
- A counter limit counts own and arriving letters together.
- Changes add up: each one stays.

> **Note:** A greedy walk must know what the last van brings to office 1, which is the circular trap.

## Coming Up With The Solution

### Example 1: two offices

Take a = 5, 1, c = 2, 6, w = 2, 4. Office 1 sorts 2 and sends 2 to office 2. Office 2 sorts its 1 letter and the 2 arriving, well under 6. The total is 5. The limits that block everything else: counter 1 costs 2, van 1 costs 2, and the letters of office 2 cost 1.

**Why this example?** It shows the cheapest set of limits equals the best flow.

### Brute force

Guess how many letters reach office 1 from office n, then walk the ring greedily. It costs q times n times the van size, hopeless for values up to 10^6.

### Optimal

The best flow equals the cheapest cut. Give each counter one bit: paid (its limit is the block) or free. Office i then pays a[i] if its own counter is free, since its letters can only be stopped at the source. If its counter is paid, it pays nothing when the next counter is paid too, and otherwise min(a[i], w[i]). The total is a sum over neighbouring bits around the ring. Put a 2 by 2 min-plus matrix per office in a segment tree; a change updates one path, and the answer is the smaller diagonal entry of the root.

## Writing The Solution

Read the input, call `sortedLetters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mail-vans-around-ring-of-offic-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: taking any entry of the product, which breaks the ring open.

**A flow on a ring with updates often becomes a cut with a few states per node.**
