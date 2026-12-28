## Problem

**Judge wheels at boxes with unknown zero points and scales, using labels from one box only.**

```text
Input           Output
1               1 1 0 1 0 0 0 1 0 1 0 0 1 1 0 0 0 1 1 1
3 0 40 20 2 1
0 82 115 1
0 80 110 1
0 75 89 0
0 82 84 0
0 91 112 1
0 84 90 0
0 75 106 1
0 86 108 1
0 76 96 0
0 95 107 1
0 73 95 0
0 91 85 0
0 78 111 1
0 75 93 0
0 87 111 1
0 87 121 1
0 87 93 0
0 89 91 0
0 87 113 1
0 72 93 0
0 92 85 0
0 74 93 0
0 81 87 0
0 88 115 1
0 88 113 1
0 82 93 0
0 77 96 0
0 78 109 1
0 80 110 1
0 83 91 0
0 89 117 1
0 91 112 1
0 79 119 1
0 84 107 1
0 87 89 0
0 81 90 0
0 80 95 0
0 78 105 1
0 75 91 0
0 89 108 1
1 297 411
1 269 357
1 268 -795
1 262 300
1 271 -688
1 259 -642
1 271 -795
1 262 297
1 265 -859
1 289 -35
1 254 -828
1 270 -731
1 264 175
1 274 103
1 266 -576
1 289 -641
1 264 -532
1 272 532
1 278 -80
1 264 114
```

The rule comes from box 0, but the wheels of the other box are first written in the units of their own box; then the same rule fits.

## Understand The Problem

- Box and column together have a zero point and a scale of their own.
- Every box sees the same mix, half flat and half sound.
- A wild value spoils one reading of a wheel, not the whole wheel.

> **Note:** The shared mix is what makes this honest. If one box saw mostly flat wheels, its middle would lie elsewhere, and lining up the middles would do harm.

## Coming Up With The Solution

### Example 1: two boxes, one column

Box 0 reads 10 12 14 16 18: middle 14, quartiles 12 and 16. Box 1 reads 200 240 280 320 9000: middle 280, quartiles 240 and 320. A reading of 16 at box 0 is (16 - 14) / 4 = 0.5, and 320 at box 1 is (320 - 280) / 80 = 0.5 too. With the mean 2008 all good readings of box 1 would look the same.

**Why this example?** It shows both parts at once, the units of a box and the one wild value.

### Brute force

Bring all boxes to common units with sorted lists and train a logistic rule by small steps. It works, but takes hundreds of passes over the data.

### Optimal

For each box and column take the median and the distance between the quartiles, box 0 included. Turn each reading into its distance from the median in these units, and set it to 0, the middle, when it is beyond 2.5. Then find the linear rule from the two class averages and the shared spread of the columns, which uses how the columns go together. The same rule judges every box.

## Writing The Solution

Read the input, call `flat_wheels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) d log(n + q) + n d^2) and the extra space is O((n + q) d).

Common mistake: Lining up all new wheels in one block. The boxes differ from each other as much as from box 0.

**Before a model travels, give every place its own ruler.**
