## Problem

**Count the stretches of the tape that the three rules can erase.**

```text
Input    Output
6 4      5
LRRLLR
```

In `LRRLLR` the pairs RR and LL vanish at once, and so do RRLL, LRRL and the whole tape.

## Understand The Problem

- Moves may also insert letters, so you cannot just delete greedily.
- A stretch is fixed by where it starts and where it ends.
- `m` is at least 3.

> **Note:** With huge `m` the block is never useful, and only equal pairs cancel.

## Coming Up With The Solution

### Example 1: the block of length three

Take m = 3 and the stretch `RLRLRL`. L sends x to -x and R sends x to 1 - x. Apply them one after another, and RL moves every number by the same step. Three such steps add 3, which is 0 modulo 3. So the whole stretch does nothing, and it can be erased.

**Why this example?** It shows that the block rule is a statement about a shift returning to zero.

### Brute force

For each stretch, try its action on every number below m. That costs about n squared times m, hopeless for n = 200000.

### Optimal

Read `L` as the action `x → -x` and `R` as `x → 1 - x` modulo `m`. `LL`, `RR` and the block all do nothing, so no move changes the action of a string. For `m` of at least 3, two strings with the same action can also be turned into each other: after removing equal neighbours a string alternates, and it does nothing only if it is made of whole blocks. So a stretch is erasable exactly when its action is the identity, which means the prefixes before and after it have the same action. An action is a sign and a shift. Count equal ones with a map, using 64-bit totals.

## Writing The Solution

Read the input, call `countErasable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:balance-tape-stretches-that-er-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cancelling equal pairs with a stack and forgetting the block.

**When moves can insert as well as delete, look for what never changes.**
