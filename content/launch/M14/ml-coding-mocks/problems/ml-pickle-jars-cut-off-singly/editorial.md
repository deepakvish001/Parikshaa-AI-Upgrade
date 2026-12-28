## Problem

**Repair a search for the cut whose two groups have the smallest mix, counted per jar.**

```text
Input       Output
2           0 3.500000 0.266667
5 1 2       -1 0.000000 0.444444
1.00
2.00
3.00
4.00
5.00
1 0 1 0 0
3 1 2
4.00
4.00
4.00
0 1 1
```

The broken program likes the cut at 1.5, because one jar alone has mix 0. The right score of that cut is 0.3, while 3.5 gives 0.266667.

## Understand The Problem

- A small score is good, and 0 means that both groups hold one kind each.
- `h` lies halfway between two different values.
- With no cut possible the mix of all the jars is returned.

> **Note:** Both faults push the same way, towards cuts that look clean and are not. Repairing one of them still leaves wrong answers.

## Coming Up With The Solution

### Example 1: six jars

Kinds in sorted order: 1, 0, 1, 0, 0, 0. Cutting off the first jar leaves five with one 1: mix 0.32. The plain average is 0.16, but the weighted score is 5/6 of 0.32, which is 0.267. The cut after three jars gives mixes 0.444 and 0: plain 0.222, weighted 3/6 of 0.444, which is also 0.222.

**Why this example?** The plain average picks the first cut and the weighted score picks the second.

### Brute force

Part and count the jars again for every threshold. With 10,000 jars that is 100 million steps for each column.

### Optimal

The running counts of the program are right. Two things change. Multiply each mix by the number of jars on its side and divide by `n`. Then give every place between two equal values an infinite score, so that it is never chosen.

## Writing The Solution

Read the input, call `best_cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d log n) and the extra space is O(n).

Common mistake: Trusting the shapes. The broken program never crashes, and each of its mixes is right; only putting them together is wrong.

**Count every jar once, and cut only where a threshold can go.**
