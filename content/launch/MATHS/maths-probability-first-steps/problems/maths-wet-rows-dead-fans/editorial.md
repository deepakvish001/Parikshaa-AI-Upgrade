## Problem

**Find the probability that a random bench is neither in a wet row nor in a column with a dead fan.**

```text
Input     Output
4 5 2 2   3 10
2 4
1 3
```

Rows 2 and 4 are wet, so rows 1 and 3 stay. Columns 1 and 3 are dead, so columns 2, 4 and 5 stay. That gives 2 · 3 = 6 good benches of 20, and 6/20 is 3/10.

## Understand The Problem

- Every bench has the same chance, so the answer is good benches over `R * C`.
- A good bench needs two things at once: a dry row **and** a working column.
- Repeated numbers in the lists count once.

> **Note:** "Not" is often counted from the other side: rows that are not wet are all rows minus the wet rows.

## Coming Up With The Solution

### Example 1: a small hall

Take 3 rows and 4 columns, with row 1 wet and column 2 dead. Rows 2 and 3 are dry, and columns 1, 3 and 4 work. So 2 · 3 = 6 of the 12 benches are good, which is 1/2. Adding the 4 wet benches and the 3 benches with no fan gives 7, but the bench in row 1, column 2 is counted twice.

**Why this example?** It shows that the bad benches of the two kinds overlap.

### Brute force

Check every bench against both lists. A hall of 10^6 by 10^6 has 10^12 benches, far too slow.

### Optimal

A bench is good when its row is dry and its column works. The two choices are free of each other, so the good benches are (dry rows) · (working columns). Put the wet rows into a set, and the dead columns into another, so that repeats count once. Then divide by R · C and reduce with the gcd. Both products need 64 bits.

## Writing The Solution

Read the input, call `goodBench`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-wet-rows-dead-fans-run]]

The time complexity is O(R + C + m + k) and the extra space is O(R + C).

Common mistake: subtracting wet benches and fanless benches from the total, and forgetting that some benches are both.

**For "neither this nor that", count the good rows and the good columns and multiply.**
