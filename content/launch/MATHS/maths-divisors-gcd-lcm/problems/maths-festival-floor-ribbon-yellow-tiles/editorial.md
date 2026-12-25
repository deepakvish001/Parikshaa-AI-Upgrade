## Problem

**Count the yellow tiles crossed by a corner-to-corner ribbon.**

```text
Input   Output
1       8
6 10
```

The 6 by 10 floor splits into two 3 by 5 blocks, and each gives 4 yellow tiles.

## Understand The Problem

- A tile counts only when the ribbon goes through its inside.
- The colour of the tile in row i and column j is yellow when i + j is even.
- The sides can be a billion, so walking the ribbon is too slow.

> **Note:** Moving along the ribbon, you enter the next tile over an edge (colour changes) or through a corner (one row and one column at once, colour stays).

## Coming Up With The Solution

### Example 1: a 4 by 6 floor

gcd(4, 6) = 2, so there are two 2 by 3 blocks. Inside a block there are 2 + 3 - 1 = 4 tiles that alternate, 2 yellow. The second block starts at row 2, column 3, so it starts red, and it still has 2 yellow. Total 4.

**Why this example?** The second block starts with the other colour, and an even length hides it.

### Brute force

Test every tile. That is n × m checks, about 10^18 for the largest floor.

### Optimal

A corner lies on the ribbon only g - 1 times, where `g = gcd(n, m)`. So there are g equal blocks of `p = n/g` by `q = m/g`, and inside one block the ribbon changes only one of row or column at a time. A block has `p + q - 1` tiles with alternating colours. Block i starts at (ip, iq). If p + q is even, p and q are both odd (they are coprime), every block starts yellow and holds one extra yellow: `g(p+q)/2`. If p + q is odd, the length p + q - 1 is even, so each block is half yellow: `g(p+q-1)/2`.

## Writing The Solution

Read the input, call `yellowTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-festival-floor-ribbon-ye-run]]

The time complexity is O(log(min(n, m))) per floor and the extra space is O(1).

Common mistake: halving the total n + m - g. The g extra yellow tiles add up and the half is wrong.

**Split at the gcd, then look at the parity inside one block.**
