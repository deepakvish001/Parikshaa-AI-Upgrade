## Problem

**Find the best next cut of both children when only the smaller child's loans can be read.**

```text
Input                 Output
1                     12.500000 0 0
2 2 3 0 1             25.000000 0 0
7 3 3 -2 1 1 -6 2 2
-2 2 2 -1 2 2 2 2 2
2 1 0 1
-3 1 2 1
```

The node has slope sum 7 in bin 0 of feature 0. The smaller child brings 2 of it, so 5 stay for the larger one. In the same way bin 2 goes from -6 to -3. The cut after bin 0 then parts 5 from -5.

## Understand The Problem

- The three sums are kept for every feature and bin.
- `low` counts loans, not bends, and holds on both sides.
- An empty bin gives two cuts the same gain; the smaller bin wins.

> **Note:** A node of two million loans is handled here by reading a few thousand of them.

## Coming Up With The Solution

### Example 1: one feature, three bins

Node slopes 6, -1, -5, bends 3, 1, 2. The smaller child has slopes 2 in bin 0 and -1 in bin 1, bends 1 each. Left for the larger one: 4, 0, -5 with bends 2, 0, 2. The cut after bin 0 gives 16/2 + 25/2 - 1/4 = 20.25.

**Why this example?** It shows a bin that becomes empty by subtraction.

### Brute force

Fill the table loan by loan and add up both sides again for every cut: over 200,000 slow steps for the table and d times B squared for the cuts.

### Optimal

Number each cell as feature times B plus bin and let `bincount` add slopes, bends and ones for all features together. Subtract from the node's table. For each child, running sums along the bins give the left side of all cuts, and the right side is the total minus the left.

## Writing The Solution

Read the input, call `two_best_cuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m d + d B) and the extra space is O(m d).

Common mistake: Adding up by the bin number alone. Then bin 3 of every feature falls into one cell.

**What is not in the small child is in the large one, so count the small one and subtract.**
