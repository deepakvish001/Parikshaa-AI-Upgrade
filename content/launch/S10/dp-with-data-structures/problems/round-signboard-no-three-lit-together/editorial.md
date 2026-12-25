## Problem

**After every rate change, find the best total with no three neighbouring lit panels on a circle.**

```text
Input       Output
5 2         15
5 5 1 1 5   19
3 5
4 9
```

After the first change the rates are 5 5 5 1 5. Lighting panels 2, 3 and 5 gives 15, since 1, 2 and 3 cannot all be lit.

## Understand The Problem

- The panels form a circle, so the last and first panels are neighbours.
- Changes stay, so the rates keep building up.
- The answer can pass 32 bits.

> **Note:** A full DP per change is correct but repeats almost all of its work each time.

## Coming Up With The Solution

### Example 1: four equal panels

Take four panels that each earn 6. Any 3 of the 4 panels are neighbours somewhere around the circle. So only 2 can be lit, and the best is 12.

**Why this example?** The circle makes a set of 3 look fine as a line but illegal as a ring.

### Brute force

One DP over the panels per change costs 20000 times 20000 steps, too slow in the worst case.

### Optimal

Let the memory be the number of lit panels in a row at the end. A panel maps memory `s` to 0 by staying dark, or to `s + 1` by earning its rate, if `s < 2`. This is a 3 by 3 table. Two neighbouring tables join by taking, for each pair, the best middle memory. A segment tree keeps the joined tables, so a change fixes one path. On a circle the memory before panel 1 equals the memory after panel `n`, so the answer is the best diagonal entry.

## Writing The Solution

Read the input, call `bestEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-signboard-no-three-lit-t-run]]

The time complexity is O(27 (n + q log n)) and the extra space is O(9 n).

Common mistake: reading the whole first row, which treats the board as a straight line.

**Make the DP step a matrix, and a change becomes a single tree path.**
