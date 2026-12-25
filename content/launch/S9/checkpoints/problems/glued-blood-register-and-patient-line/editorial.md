## Problem

**Cut two glued strings into blood groups, give bags to patients in line order, and report how many were served and the first bag left.**

```text
Input       Output
B+O-A+AB-   2 3
A+A-AB+
```

The `A+` patient takes the `O-` bag at position 2, the earliest one that fits. The `A-` patient gets nothing. The `AB+` patient takes position 1. So two are served and position 3 is the first left.

## Understand The Problem

- Every group ends with its sign, so the sign tells you where to cut.
- `AB` is one group, not `A` followed by `B`.
- A patient takes the earliest bag that fits, not the bag of her own group.

> **Note:** A group can be stored as a small number: 1 for `A`, 2 for `B` and 4 for `+`. Then a bag fits a patient when the bag has no bit that the patient lacks.

## Coming Up With The Solution

### Example 1: the exact group typed later

The bags are `O-A+` and the patients are `A+O-`. The first patient may take both bags, so she takes the earlier one, `O-`. The second patient is `O-`, and only an `O-` bag fits her. It is gone, so only one patient is served and bag 2 is left.

**Why this example?** Saving the universal bag would serve both, but that is not the rule given. Follow the statement exactly.

### Brute force

Keep all bags in a list and scan it for each patient. With 100000 bags that never fit and 100000 patients this is about 10 billion checks.

### Optimal

There are only 8 groups. Put the positions of the bags into 8 lists, in order. For each patient look at the oldest unused bag of every group that fits, take the smallest position, and move that list forward. At the end the smallest unused position among the 8 fronts is the second answer. The work is about 8 steps for a patient.

## Writing The Solution

Read the input, call `serveLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glued-blood-register-and-patie-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: reading the string letter by letter and keeping only the last letter, so `AB` turns into `B`.

**When there are only a few kinds, keep one queue for each kind.**
