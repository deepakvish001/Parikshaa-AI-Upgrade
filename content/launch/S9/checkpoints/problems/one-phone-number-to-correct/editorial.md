## Problem

**Change at most one number so that the alert from nurse 1 reaches as many nurses as possible.**

```text
Input             Output
8                 6
2 3 2 5 1 7 6 6
```

Nurses 1, 2, 3 know now. The chain `8, 6, 7` outside is the longest, so nurse 3 calls 8 and six nurses know.

## Understand The Problem

- Each nurse has exactly one next nurse, so every chain ends by going round a ring.
- The marked nurses are those reached from nurse 1 today.
- A changed number matters only if a marked nurse has it.

> **Note:** If the last marked nurse is the one changed, the whole old chain stays. Changing an earlier one can only drop some of it, and whatever you gain is in the outside chain or in the dropped part.

## Coming Up With The Solution

### Example 1: a branch that runs into the chain

Let nurses 1 and 2 call each other, nurse 3 call 1, and nurse 4 call 3. Only 1 and 2 know. Make nurse 2 call 4: then 4 and 3 hear it, and 3 calls 1, who knows. Four nurses know.

**Why this example?** The new nurses may feed into the old chain. Looking only at separate groups misses them.

### Brute force

Try all pairs of nurse and new number, and walk from nurse 1 each time. This is cubic and works for tiny inputs only.

### Optimal

Mark the walk from nurse 1. For each other nurse, follow her numbers until a marked nurse or a nurse already on this walk. Keep the path. If it closed a new ring, every ring member gets the ring size. Then go back along the path and give each nurse one more than the next one; a marked nurse counts 0. Each nurse is solved once. The answer is the marked count plus the largest value.

## Writing The Solution

Read the input, call `mostInformed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-phone-number-to-correct-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: walking again from every nurse, which is quadratic on one long branch.

**With one next node each, decide which edge to change first, then memorise walk lengths.**
