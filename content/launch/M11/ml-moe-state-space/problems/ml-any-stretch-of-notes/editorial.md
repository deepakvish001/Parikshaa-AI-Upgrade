## Problem

**Find the state after many pieces of one long tune, when each note multiplies the state by a matrix and adds a vector.**

```text
Input      Output
1          1.500000 6.000000
2 2 4 3    7.000000 -3.000000
0 1        5.000000 2.000000
1 0
1 0
0.5 0
0 1
0 2
0 1 1 0
0 2 4 2
1 1 7 -3
1 4 8 0
```

Piece 1 hears key 0, which swaps the two numbers and adds 1 to the first, and then key 1, which halves the first and adds 2 to the second: (4, 2), (3, 4), (1.5, 6).

## Understand The Problem

- `right` itself is not heard, so the length of a piece is `right - left`.
- A row of a matrix has absolute sum at most 1, so states never explode.

> **Note:** State space layers run this way on a graphics card: joined steps let many workers share one chain.

## Coming Up With The Solution

### Example 1: three notes joined by hand

One number. Key u is h to 0.5h + 1, key v is h to -h + 3. The tune is u, v, u. Joining u and v gives -(0.5h + 1) + 3 = -0.5h + 2. Joining that with u gives 0.5(-0.5h + 2) + 1 = -0.25h + 2. From h = 4 the answer is 1. Note by note: 3, 0, 1.

**Why this example?** It shows the two rules of joining, and that v before u would be different: 0.5(-h + 3) + 1 = -0.5h + 2.5.

### Brute force

Hear every note of every piece. With 12,000 pieces of up to 100,000 notes that is about a billion steps.

### Optimal

For every place keep the joined step of the next `width` notes, beginning with single notes. A block of double width is the block here followed by the block `width` places on. A piece of length 13 is 1 + 4 + 8 notes: take the block of size 1 at its left end, move on by 1, then the block of 4, then 8. All pieces that need a size use it together in one batched product.

## Writing The Solution

Read the input, call `play_stretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n m^3 + q m^2) log n) and the extra space is O(n m^2).

Common mistake: Writing the product in reading order. The first note touches the state first, so its matrix stands on the right.

**If two steps make one step of the same kind, any chain can be cut into ready blocks.**
