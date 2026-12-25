## Problem

**Find the k-th smallest total when exactly one price is taken from every row.**

```text
Input   Output
3 3 3   10
1 3 8
2 4 9
5 6 7
```

The totals begin 8, 9, 10, so the third cheapest hamper costs 10.

## Understand The Problem

- Every row is sorted, so box 1 everywhere is the cheapest hamper.
- Hampers are counted by their boxes, so equal prices repeat.
- There can be 100 to the power 100 hampers, but k is at most 5000.

> **Note:** A partial total that is not among the k cheapest can never be part of the k cheapest hampers, because the k better ones can be finished in the same way.

## Coming Up With The Solution

### Example 1: two stalls, many ties

Take rows 1 1 4 and 2 3 3 with k = 3. After the first stall the totals are 1, 1, 4. Merging with the second row gives 3, 3, 4, and so on. The third is 4, and two hampers before it share the price 3.

**Why this example?** Equal values must each keep their own place, which a set would lose.

### Brute force

Make every hamper and sort. Even 10 stalls with 10 boxes give 10000000000 hampers.

### Optimal

Keep a sorted list of at most k totals, starting with just 0. For each row, every kept total plus the row is a sorted list. Push the first of each into a min-heap, pop up to k values, and after each pop push the next one of the same list. The popped values are the new kept list.

## Writing The Solution

Read the input, call `kthHamper`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-kth-cheapest-festival-run]]

The time complexity is O(r · (k + c) · log k) and the extra space is O(k + r · c).

Common mistake: changing one stall at a time from the cheapest hamper misses hampers that change two or more. Keeping only c totals, or removing equal totals, also gives wrong places.

**When only the first k results matter, cut every step down to k.**
