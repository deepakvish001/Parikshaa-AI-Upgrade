## Problem

**Keep two loads per span under additions, swaps and mirrors, and report three maxima of a range.**

```text
Input        Output
3 6          5 4 5
5 1 2        15 16 31
0 4 3
4 1 3
1 1 1 2 10
2 2 3
3 2 1 1
1 2 1 3 1
4 1 3
```

The first report sees a total of 5 on every span. After the four changes, circuit 1 is `15 4 3` and circuit 2 is `16 12 3`, so the second report is 15, 16 and 31.

## Understand The Problem

- Mirroring copies one circuit onto the other, so the old load of the target is lost.
- The total is taken on one span, not from two different spans.
- Loads can be negative, so start the maxima very low.

> **Note:** All four actions turn the pair of loads into another pair, and each new load is an old load plus a number.

## Coming Up With The Solution

### Example 1: a swap after an addition

One span has loads 2 and 9. Add 5 to circuit 1: the tag says new 1 is old 1 plus 5. Then swap: new 1 is old 2 plus 0 and new 2 is old 1 plus 5, giving 9 and 7.

**Why this example?** It shows that the added number travels with its circuit when two tags are joined.

### Brute force

Apply every action span by span. With 30000 spans and 30000 actions this is about 900 million steps.

### Optimal

A lazy tag is a source and an amount for each of the two new loads. To join tags, read the source and amount of the older tag at the source named by the newer one. A node keeps the maxima of load 1, load 2 and the total. If the two sources differ, the old total is still right and the two amounts are added. If they are the same, the old total becomes twice that old maximum.

## Writing The Solution

Read the input, call `worstLoading`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:double-circuit-poles-worst-loa-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: swapping the maxima but leaving the waiting amounts where they were.

**Describe a tag as where each new value comes from and what is added, and any mix of add, swap and copy composes.**
