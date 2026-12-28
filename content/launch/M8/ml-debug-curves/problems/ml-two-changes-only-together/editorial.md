## Problem

**Repair the search for two changes that break a run only together, with few questions and small loads.**

```text
Input   Output
1       2 5
6 2 5
```

Both halves of the six changes pass, so 2 and 5 can only be found by loading parts of both halves at once.

## Understand The Problem

- `room` is about half of the changes, so all but a few can never be loaded together.
- A failing run says that both are in; a passing run says only that one is out.

> **Note:** There are about n²/2 pairs and each answer halves them at best. So nearly 2 · log2 n questions are needed, and only a few are to spare.

## Coming Up With The Solution

### Example 1: eight changes

Pair 3 and 8, groups 12, 34, 56, 78. The loads 1234, 5678, 1256, 1278 and 3456 pass, so 3478 must fail. Its starts 34 and 347 pass, so 8 is one. With 8 loaded, 3 fails: the pair is 3 and 8.

**Why this example?** The pair is in the last crossing, so all five first questions are used.

### Brute force

Load each pair alone. For 100,000 changes that is about 5 thousand million runs.

### Optimal

Any two changes lie in two of four groups, and two groups fit the machine. Five questions settle which two, as the sixth is left over. In that failing set, longer starts fail and shorter ones pass, so halving finds where it turns: the change there is the later one of the pair. Keep it loaded and halve again for the earlier one.

## Writing The Solution

Read the input, call `find_pair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n), with at most 2 · ceil(log2 n) + 3 questions and the extra space is O(n).

Common mistake: Dropping the half that passed. It may hold one of the two.

**When the fault needs two, a pass proves nothing about one.**
