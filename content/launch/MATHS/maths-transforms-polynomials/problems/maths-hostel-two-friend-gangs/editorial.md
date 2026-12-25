## Problem

**From the number of all arrangements, count those with exactly two gangs.**

```text
Input      Output
4          0 1 3 19
1 2 8 64
```

With friendship circles, 4 students give 16 splits of kind 1 + 3 and 3 of kind 2 + 2.

## Understand The Problem

- Students are all different.
- A gang's structures depend only on its size.
- The two gangs have no order.

> **Note:** `g` can be any list of residues, because a matching list of single gangs always exists.

## Coming Up With The Solution

### Example 1: three students, any counts

Let one student give 2 structures and a pair give 3. Two gangs on three students are a pair plus a single: 3 ways to choose the single, times 3 times 2, so 18.

**Why this example?** It shows that we choose who goes where, and then each gang picks its own structure.

### Brute force

Remove the gang of student 1: `c[m] = g[m] - sum C(m-1, k-1) c[k] g[m-k]`. This takes about n^2 / 2 steps with several multiplications, far too slow for 50000.

### Optimal

Divide counts by factorials. Picking unordered gangs on different students gives powers of the single-gang series divided by `k!`, so `G = e^C`. Hence `C' = G'/G`: invert `G`, multiply by `G'`, integrate. Two gangs are `C^2 / 2`. Finally multiply by `m!`.

## Writing The Solution

Read the input, call `twoGangs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-two-friend-gangs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the half, so every pair of gangs is counted twice.

**On labelled objects, connected pieces are the logarithm of everything.**
