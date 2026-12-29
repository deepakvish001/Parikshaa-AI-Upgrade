## Problem

**Check every sum that the office typed, and name only the cells where a mistake was made.**

```text
Input
1
[{"row": 2, "kind": "school", "boys": 40, "girls": 35, "total": 75}, {"row": 3, "kind": "school", "boys": 21, "girls": 30, "total": 51}, {"row": 4, "kind": "cluster", "schools": 2, "boys": 61, "girls": 56, "total": 126}, {"row": 5, "kind": "school", "boys": 10, "girls": 12, "total": 22}, {"row": 6, "kind": "cluster", "schools": 1, "boys": 10, "girls": 12, "total": 22}, {"row": 7, "kind": "block", "schools": 4, "boys": 71, "girls": 77, "total": 148}]

Output
[{"column": "girls", "right": 65, "row": 4, "typed": 56}, {"column": "schools", "right": 3, "row": 7, "typed": 4}]
```

The first cluster has 65 girls, but somebody typed 56, the same digits the other way round. The block line counts 4 schools and there are 3. The block's girls are right, because they are checked against the schools.

## Understand The Problem

- Sums come from school lines only, never from other sums.
- The block has its own running sum, because some schools stand under no cluster.
- Blank means "not said", so it cannot be wrong.

> **Note:** Send this list with the row numbers before the next call. "Row 4, girls: typed 56, right 65" ends the argument kindly.

## Coming Up With The Solution

### Example 1: a school whose total has two digits changed over

Boys 14, girls 14, total typed 82. The right total is 28, so this cell is named. The cluster line says 82. It adds the typed totals, gets 82 too, and is not named. One mistake, one line in the letter.

**Why this example?** If the cluster were checked against 28, the office would get three complaints for one slip.

### Brute force

For each control line go back up the sheet and collect its schools again. It is right, and slow only on very long sheets, but the rule for where a cluster begins is easy to get wrong.

### Optimal

Walk down once with two sums. Fill a school's blanks, check its own total, and add it to both. At a cluster line compare with the first sum and begin it again. At the block line compare with the second one.

## Writing The Solution

Read the input, call `check_totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n lines and the extra space is O(1) besides the answer.

Common mistake: Building the block's sum from the cluster lines. It repeats every mistake of a cluster and loses the schools without one.

**Add from the detail, compare at each level, and name a mistake once.**
