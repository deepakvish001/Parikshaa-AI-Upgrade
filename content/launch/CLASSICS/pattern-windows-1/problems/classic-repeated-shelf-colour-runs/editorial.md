## Problem

**List each run of `k` letters that starts at two or more places, in the order of first appearance.**

```text
Input     Output
7 3       1
RGBRGBY   RGB
```

The five runs of length 3 are RGB, GBR, BRG, RGB and GBY. Only RGB is there twice.

## Understand The Problem

- A run is a block of `k` neighbouring letters of `s`.
- Two copies of a run may share books.
- Each repeated run is printed once, however often it comes.

> **Note:** The order of the list is the order of the first copies. It is not the order in which the second copies are found.

## Coming Up With The Solution

### Example 1: copies that share books

Take `s = GGGB` and `k = 2`. The runs are GG, GG and GB. GG starts at place 0 and at place 1, so it is repeated, even though the two copies share a book. The list is just GG.

**Why this example?** Many people skip overlapping copies and lose answers like this one.

### Brute force

Take each starting place and compare its run with every other run. With 100000 books that is about 5 billion comparisons of runs, far too slow.

### Optimal

A letter has four choices, so it needs 2 bits. A run of `k` letters is then a number below `4^k`. When the window moves right, shift the number left by 2 bits, add the new letter and cut off the old one with a mask. Count each number in an array and remember the order in which new numbers appear. At the end keep the numbers with count 2 or more, in that order, and cut their text out of `s`.

## Writing The Solution

Read the input, call `repeatedRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-repeated-shelf-colour-run]]

The time complexity is O(n) and the extra space is O(4^k).

Common mistake: adding a run to the list when its second copy appears. The list then has the wrong order.

**A small alphabet turns a fixed window into one integer that you can update in O(1).**
