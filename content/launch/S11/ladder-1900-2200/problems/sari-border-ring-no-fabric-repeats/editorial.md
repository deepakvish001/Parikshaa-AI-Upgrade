## Problem

**Lay all saris in one ring with matching border colours and no equal fabrics side by side.**

```text
Input   Output
3 6     1 3 4 2 6 5
1 2 1
1 2 2
2 3 3
2 3 1
3 1 2
3 1 3
```

Colours 1, 2 and 3 form a doubled triangle, and every colour has four ends with no fabric more than twice. So a ring of six exists. In sample 2 a colour has two ends of fabric 1, which would have to touch.

## Understand The Problem

- Colours are points and saris are lines between them.
- A ring is a closed walk that uses every line once.
- The fabric rule is about two lines that follow each other at a point.

> **Note:** At each colour every visit of the ring uses two ends. So the number of ends is even, and no fabric may have more than half of them.

## Coming Up With The Solution

### Example 1: two small rings at one colour

Colour 1 has saris A and B of fabrics 1 and 2 going to colour 2, and C and D of fabrics 1 and 2 going to colour 3. Pairing gives ring A-B and ring C-D. They meet at colour 1. Partner A with D (fabrics 1 and 2) and B with C (fabrics 2 and 1). Now there is one ring: A, B, C, D.

**Why this example?** Pairing A with C would put two saris of fabric 1 together, so the other swap is needed.

### Brute force

Extend a walk one sari at a time and go back when stuck. It is exponential.

### Optimal

Sort the ends at each colour by fabric and pair end i with end i + d/2. No fabric covers more than half, so partners differ; if a pair does not, the answer is -1. These partners split the saris into closed rings. If two rings pass through one colour, take a pair (a, b) of one and (c, d) of the other. Pairing a-c and b-d, or a-d and b-c, merges them, and at least one of the two keeps fabrics different. Track rings with a union-find. If more than one ring remains at the end, the display is not connected.

## Writing The Solution

Read the input, call `borderRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-border-ring-no-fabric-rep-run]]

The time complexity is O((n + m) α) and the extra space is O(n + m).

Common mistake: joining rings without checking the fabrics after the swap.

**Solve the local rule at every point first, then stitch the loops together.**
