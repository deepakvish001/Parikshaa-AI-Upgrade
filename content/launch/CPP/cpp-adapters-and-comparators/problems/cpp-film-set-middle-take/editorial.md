## Problem

**How do you find the middle take while takes are added, thrown away and re-rated?**

```text
Input   Output
5       1
S 7     2
S 3     1
S 7     1
X 2     3
R 1 9
```

Three shots give the line 2, 1, 3, so take 1. After take 2 goes, two takes remain and the earlier one in the line is shown. Raising take 1 to 9 puts take 3 first.

## Understand The Problem

- With an even number of takes the lower middle is shown.
- The pair (rating, take) is never equal for two takes.

> **Note:** an entry's heap size is not the number of live takes in it.

## Coming Up With The Solution

### Example 1: a take that moves

Shoot ratings 10, 20 and 30. The lower half is takes 1 and 2, the upper half take 3. Rate take 1 as 40: its old entry dies and the lower half has one live take, the upper one. A new entry goes above, then take 3 comes down. The middle is take 3.

**Why this example?** the take crossed halves although its old entry is still inside the lower heap.

### Brute force

Sort the kept takes after every line. With 30000 lines this is far too slow.

### Optimal

Hold the lower half in a max-heap and the upper in a min-heap, ordered by rating and then take number. Count the live takes of each side yourself. A removal lowers one count and raises that take's version, so the old entry is recognised later. Balance until the lower side has as many takes as the upper, or one more, cleaning dead entries from a top before using it. A re-rating is a removal and an insertion.

## Writing The Solution

Make one `Reel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: using `size()` of the heaps for balancing, or judging an entry by its rating.

**With lazy deletion, count the living yourself and never read a top without cleaning it.**
