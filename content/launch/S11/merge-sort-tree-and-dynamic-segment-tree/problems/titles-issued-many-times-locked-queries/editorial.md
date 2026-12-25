## Problem

**For each stretch of the register, find how many titles appear in it at least m times.**

```text
Input           Output
7 4 2           2
3 5 5 5 3 7 5   1
1 7             1
3 6             0
2 4
4 6
```

The whole register has title 3 twice, title 5 four times and title 7 once. With m = 2 the answer is 2. The next stretch is 1..4, where only title 5 repeats, so the answer is 1.

## Understand The Problem

- A title is counted once, however often it appears.
- The same m is used for every question.
- `x` and `y` must be decoded with the last answer before use.

> **Note:** The decoding forces you to answer each question before you can read the next one.

## Coming Up With The Solution

### Example 1: one title with four appearances

A title sits at entries 2, 5, 6 and 9, with m = 2, and the stretch is 4..10. Inside are 5, 6 and 9. For entry 6 and entry 9 the previous appearance is at 5 or later, so both are at least the second one: count 2. Only entry 9 also has its second previous appearance, entry 5, inside: subtract 1. The title counts once.

**Why this example?** The first difference counts every appearance from the second on, and the second removes all but one of them.

### Brute force

Count the titles of the stretch again for every question. With long stretches this is 750 million steps.

### Optimal

Inside l..r, exactly one entry of a title in demand is its m-th appearance. An entry is at least the m-th if its (m-1)-th earlier appearance is at l or later, and it is past the m-th if its m-th earlier appearance is at l or later too. So the answer is the number of entries of l..r with the first value at least l, minus the number with the second value at least l. Both values are known before any question, so build a merge sort tree over each. A question takes O(log n) nodes and one binary search in each.

## Writing The Solution

Read the input, call `popularTitles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:titles-issued-many-times-locke-run]]

The time complexity is O((n + q log n) log n) and the extra space is O(n log n).

Common mistake: counting every entry that has enough earlier appearances, without removing the later ones.

**To count values, choose one entry to represent each value and describe it by a condition on stored positions.**
