## Problem

**Count orders of heights `1..n` with low stools at both ends, where each height has a wanted role.**

```text
Input   Output
4       8
VSPP
```

The dip opens a block, the slope picks one of four sides and one peak picks one of two gaps.

## Understand The Problem

- A role depends on the dancer's two neighbours.
- The stools count as shorter neighbours.
- `?` allows all three roles.

> **Note:** The role is given for a height, not for a position in the line.

## Coming Up With The Solution

### Example 1: what each role does

Suppose one free block stands between the two stool blocks. A dip opens a new block in one of 2 gaps. A slope sticks to one of 4 open sides. A peak joins two neighbouring blocks in one of 2 gaps.

**Why this example?** It shows where the numbers `c + 1`, `2c + 2` and `c + 1` come from.

### Brute force

Try all `n!` orders and check each one.

### Optimal

Place dancers from short to tall. When a dancer is placed, a neighbour that is already there is shorter, and one that comes later is taller. So a dip has no placed neighbour and starts a new block. A slope has one and extends a block. A peak has two and merges blocks. Only the number `c` of blocks away from the stools matters. A dip has `c + 1` gaps and gives `c + 1`. A slope has `2c + 2` sides and keeps `c`. A peak has `c + 1` pairs and gives `c − 1`. When `c = 0`, a peak joins the stool blocks, so only the tallest may do it.

## Writing The Solution

Read the input, call `countLineups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heights-roles-peak-dip-slope-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: Closing the line before every dancer is placed.

**Insert by value and remember how many pieces the permutation is in.**
