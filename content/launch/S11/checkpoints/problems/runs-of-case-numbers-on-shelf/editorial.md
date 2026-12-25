## Problem

**For each locked question, count the runs of consecutive case numbers among the boxes l to r.**

```text
Input       Output
5 4         1 2 1 2
4 2 3 5 2
0 3
4 0
0 4
1 3
```

The first question has x = 0, y = 3 and last = 0, so it is boxes 1 to 4: numbers 2, 3, 4 and 5 form 1 run. That 1 unlocks the next question.

## Understand The Problem

- A case number counts once, however many boxes carry it.
- A run is a block of consecutive numbers among those present.
- The answers unlock later questions, so the questions must be answered one by one.

> **Note:** Sorting or reordering the questions is not possible here.

## Coming Up With The Solution

### Example 1: a gap that closes

Take the boxes 1 3 2. After two boxes the last positions are 1 for number 1 and 2 for number 3, two runs. Box 3 carries 2: number 1 stops ending a run, number 2 stops too because 3 is present, and the three boxes form 1 run.

**Why this example?** One box can change the marks of its own number and of the number below it.

### Brute force

Put the numbers of boxes l to r into a set and count those with no successor. A question can cost 45000 steps, and there are 45000 questions.

### Optimal

Count each run at its largest number v. For a right end r, v is present and v+1 absent exactly when `last[v+1] < l ≤ last[v]`. So put +1 at `last[v]` and -1 at `last[v+1]`, and the answer is the sum of all marks from l on. A new box with number v only changes the marks of v and v-1, at most six points. Keep one version of a persistent sum tree for every r.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:runs-of-case-numbers-on-shelf-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: updating only the new number and forgetting the number just below it.

**Turn "is present, next is absent" into an interval of left ends, then keep one version per right end.**
