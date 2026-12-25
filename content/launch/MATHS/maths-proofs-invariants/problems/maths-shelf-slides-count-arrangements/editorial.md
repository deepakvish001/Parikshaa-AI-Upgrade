## Problem

**Count the shelves that can be reached by sliding blocks of exactly k books.**

```text
Input   Output
5 2     3
11010
```

The three shelves are 11010, 01110 and 01011. One pair of books can sit in any of the three gaps, and the single book stays where its gap is.

## Understand The Problem

- A move swaps an empty place with a block of exactly `k` books next to it.
- Empty places never pass each other.
- The count can be huge, so print it modulo 1000000007.

> **Note:** The starting shelf counts too.

## Coming Up With The Solution

### Example 1: two empty places and some books

Take k = 3 and shelf 1111010. The gaps are 4, 1 and 0 books, remainders 1, 1, 0. There is one whole pack, and three gaps can receive it, so the answer is 3.

**Why this example?** It shows that a remainder stays in its gap while packs move.

### Brute force

Search every reachable shelf. With n near 200000 there are astronomically many.

### Optimal

A move takes k books from one side of a zero to the other, so only the two gaps around that zero change, by exactly k. Each gap keeps its length mod k. The packs of k move freely between neighbouring gaps, so any sharing is possible. Count with stars and bars: m packs into z+1 gaps gives C(m + z, z), computed with factorials and an inverse.

## Writing The Solution

Read the input, call `countShelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shelf-slides-count-arran-run]]

The time complexity is O(n + log M) and the extra space is O(n).

Common mistake: dividing the total number of books by k, which mixes books of different gaps.

**Find what a move cannot change, then count everything that keeps it.**
