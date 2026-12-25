## Problem

**From pole s, find the k-th pole whose height is at least w.**

```text
Input     Output
4 3       4
3 8 5 9   3
1 8 2     -1
3 4 1
3 9 2
```

With w = 8 only poles 2 and 4 count, so k = 2 gives pole 4. With s = 3 and w = 4, pole 3 is counted first. With w = 9 there is only one pole.

## Understand The Problem

- A height equal to `w` counts.
- Pole `s` is included in the walk.
- The answer is a pole number, not a count.

> **Note:** A different w changes which poles exist for the question. Sorting the questions by w removes that problem.

## Coming Up With The Solution

### Example 1: two questions with falling w

Take heights 2, 7, 4, 7. First the question w = 7: poles 2 and 4 are marked. For s = 1 and k = 2 the answer is 4. Then w = 4: pole 3 is also marked. For s = 3 and k = 2, two marks lie before pole 3 minus one: only pole 2, so the rank is 1 + 2 = 3, and the third marked pole is 4.

**Why this example?** It shows how the rank shifts the start, and how marks are only added.

### Brute force

Walk from s for every question: up to 900 million steps.

### Optimal

Answer from the largest w down. Before each question, mark in a Fenwick tree all poles of height at least w. Count the marks before s, add k, and that is the rank of the wanted pole among all marks. If the rank is more than the number of marks, print -1. Otherwise walk down the tree from the highest power of two.

## Writing The Solution

Read the input, call `findPoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-tall-enough-pole-ahead-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: looking for the k-th mark of the whole line and forgetting the marks before s.

**"k-th from position s" is "rank (marks before s) + k from the front".**
