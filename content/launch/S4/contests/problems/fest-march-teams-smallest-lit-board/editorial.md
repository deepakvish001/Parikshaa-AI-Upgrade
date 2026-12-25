## Problem

**Cut the line into k teams so that the OR of the team XORs is as small as possible.**

```text
Input     Output
4 2       2
2 5 5 2
```

The prefix XORs are 2, 7, 2, 0. With the limit 2, the good places are positions 1, 3 and 4. Two teams need two of them, ending at position 4, so 2 works.

## Understand The Problem

- A team is a block of the line, and there are exactly `k` blocks.
- The board holds a bit if any one team code holds it.
- The XOR of all badges is the XOR of all team codes.

> **Note:** A smaller board means a smaller number, so a high bit matters more than all lower bits together.

## Coming Up With The Solution

### Example 1: three teams from five students

Take badges 1, 1, 4, 1, 5 and `k = 3`. Prefix XORs are 1, 0, 4, 5, 0. With the limit 1, the good places are 1, 2 and 5, which is three places, and position 5 is the end. So teams `1`, `1`, `4 1 5` have codes 1, 1, 0 and the board shows 1.

**Why this example?** The last team holds large badges, and still its code is 0.

### Brute force

Try every set of `k - 1` cuts. For 100000 students the number of sets is far beyond any computer.

### Optimal

Ask whether a limit `M` is enough. The code of a team is the XOR of the prefix values at its two ends. Starting from 0, if every code fits in `M`, every prefix value at a cut fits in `M`; and the other way round too. So count positions whose prefix XOR fits, require the last position to be one, and need at least `k` of them (extra teams can be joined). Start with the OR of all badges and try to remove bits from the highest, keeping a removal when the test passes. That is 30 passes over the line.

## Writing The Solution

Read the input, call `smallestBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-march-teams-smallest-lit-run]]

The time complexity is O(30 · n) and the extra space is O(1).

Common mistake: forgetting to test the end of the line. The last team always ends there, so the whole XOR must fit too.

**Fix the answer bit by bit, and turn a condition on parts into one on prefixes.**
