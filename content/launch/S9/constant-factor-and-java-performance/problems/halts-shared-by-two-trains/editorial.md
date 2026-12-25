## Problem

**For many pairs of trains, count the stations where both halt.**

```text
Input        Output
3 4          1
3 10 20 30   2
2 30 40      1
3 50 10 30   2
1 2
3 1
2 1
2 2
```

Train 1 halts at 10, 20 and 30, and train 2 at 30 and 40, so they share one station. The pair (1, 2) comes back as (2, 1) and has the same answer.

## Understand The Problem

- A question is an unordered pair of trains.
- A train asked with itself gives its own number of halts.
- The station codes are not sorted.

> **Note:** The sum of all halts is small, so a few trains are long or many are short, never both.

## Coming Up With The Solution

### Example 1: a long train and short ones

Train 1 halts at 1 to 6, train 2 only at 4. Walking train 2 takes one look-up and gives 1. Walking train 1 would take six.

**Why this example?** The same answer can cost very different work, depending on which side you walk.

### Brute force

Compare every halt with every halt for every question. Two trains of 25000 halts give 625 million comparisons for one question.

### Optimal

Keep a set, or a sorted array, for each train. For a new pair, walk the train with fewer halts and look up in the other. Store the answer under `min · 100000 + max`. Why is this fast? A pair costs at most the smaller size `s`. With total size `N`, at most `N / s` trains have size `s` or more, so there are few different pairs of long trains. Balancing this with `q` questions gives about `N · √q` look-ups, some ten million.

## Writing The Solution

Read the input, call `sharedHalts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:halts-shared-by-two-trains-run]]

The time complexity is O(total · √q) in the worst case and the extra space is O(total + q).

Common mistake: forgetting the memory of answers, because one pair of long trains may be asked 40000 times.

**Walk the small side, and never do the same pair twice.**
