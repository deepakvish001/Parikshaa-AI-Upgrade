## Problem

**Choose people in a tree so that each chosen one has at most one chosen neighbour, with the most value.**

```text
Input     Output
4         15
5 5 1 5
1 2 3
```

The four form a line with values 5, 5, 1, 5. Persons 1, 2 and 4 give 15. Adding person 3 would link 2, 3 and 4 together.

## Understand The Problem

- A link exists only between a manager and a direct report.
- Two linked people may both go, but neither may have a second chosen link.
- Values are large, so the total needs 64 bits.

> **Note:** A manager number is always smaller than the report number, so going from n down to 1 finishes reports first.

## Coming Up With The Solution

### Example 1: a short line

Take a line of three, all worth 10. Person 3 has out 0 and alone 10. Person 2 has out 10, alone 10 and pair 20. Person 1 is the head: out 20, alone 10 + 10 = 20, and pair 20 + (10 - 10) = 20. The answer is 20.

**Why this example?** It shows that the chain of three, worth 30, is never counted.

### Brute force

Try every set of people. With 50000 people that is far beyond any time limit.

### Optimal

Keep three values per person: not chosen, chosen with no chosen report, and chosen with one. Not chosen adds the best of all three of each report. Chosen alone adds the reports' "not chosen". Chosen with one takes the alone value and changes exactly one report from "not chosen" to "chosen alone", picking the largest difference, even if that difference is negative.

## Writing The Solution

Read the input, call `bestBatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-training-one-buddy-allo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Letting the partner report have its own chosen report. Then three people form a chain.

**When a rule limits neighbours, put the number of used neighbours into the state.**
