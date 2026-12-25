## Problem

**List the reports whose removal alone leaves no contradiction.**

```text
Input   Output
4 4     3
1 2 5   1 2 3
2 3 4
1 3 7
3 4 2
```

The cycle of reports 1, 2, 3 gives 9 one way and 7 the other. Any one of them can go. Report 4 is in no cycle, so removing it fixes nothing.

## Understand The Problem

- Heights are free: only differences matter.
- A clash is a cycle whose differences do not add up to zero.
- If nothing clashes, all reports qualify.

> **Note:** Being on every bad cycle is not enough. The cycles must also agree on how wrong they are.

## Coming Up With The Solution

### Example 1: two cycles with one shared report

Marks 1, 2 joined by one report of 0, with two other paths back that sum to 5 and 6. Removing the shared report leaves a cycle of the two other paths, with total 5 − 6, not zero. So it does not qualify.

**Why this example?** Both bad cycles use the shared report, yet no single value of it could satisfy both.

### Brute force

Remove each report and search again: about m · (n + m) steps, billions at these limits.

### Optimal

Build a depth first forest and heights from it. Every other report joins a mark to an ancestor, and its error is d minus the height difference. A non-tree report qualifies only if it is the sole one with an error. Removing the tree report above mark v lets the subtree of v move by some s. Every back report leaving the subtree then needs error equal to s, turned to point from its deeper end; a correct one needs s = 0. So all wrong ones must cover v with one common s, and no correct one may cover it. Count coverage with +1 at the deeper end, −1 at the ancestor, summed bottom-up.

## Writing The Solution

Read the input, call `suspects`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-wrong-height-report-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: comparing errors without fixing their direction.

**A removed tree edge frees exactly one number, the shift of its subtree.**
