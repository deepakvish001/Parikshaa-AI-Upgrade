## Problem

**Add the lit cells of every box with at most n cells.**

```text
Input   Output
5       49
```

With n = 5 the boxes in one line light 43 cells in all. The three orders of 1 × 2 × 2 light 2 cells each, because the laser crosses two walls at once in the middle. That gives 49.

## Understand The Problem

- A box and its turned copies are different boxes.
- Crossing two or three walls at the same moment enters only one new cell.
- The answer needs 64 bits.

> **Note:** One box lights `a + b + c - gcd(a,b) - gcd(b,c) - gcd(a,c) + gcd(a,b,c)` cells, by counting wall crossings without repeats.

## Coming Up With The Solution

### Example 1: a cube of side 2

Take the box 2 × 2 × 2. The side sum is 6. Each pair has gcd 2, so subtract 6. The three sides have gcd 2, so add 2. The laser lights 2 cells: the first cube and the last one, which meet at the centre.

**Why this example?** All seven parts of the formula matter here, and the picture is easy to check.

### Brute force

Building every box means about n · ln² n / 2 boxes, more than 10^11 for n = 10^9.

### Optimal

Write each gcd as the sum of `φ(g)` over its divisors. If g divides two sides, divide it out: the product bound becomes `n / g²`. For three sides it becomes `n / g³`. So only T(m) is needed, the number of triples with product at most m. Count sorted triples a ≤ b ≤ c: a goes to the cube root, b to the square root of m / a, and c is a range. The same loop gives the sum of the sides.

## Writing The Solution

Read the input, call `litCells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:laser-through-crystal-boxes-run]]

The time complexity is O(n^(2/3)) and the extra space is O(√n).

Common mistake: using `n / g` for a pair, though g leaves the product twice.

**Turn a gcd into totients, and the product bound shrinks by the right power of g.**
