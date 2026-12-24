## Problem

**Count the ways to cut the string into boxes of 2 or 3 equal letters.**

```text
Input    Output
KKKKDD   1
```

In `KKKKDD`, the K group of four splits only as 2 + 2, and the D pair is one box, so there is 1 way.

## Understand The Problem

- Each letter is one mango, in order.
- A box has 2 or 3 neighbours of one kind.
- The answer counts different cut positions.

> **Note:** If a single mango of one kind stands between other kinds, no boxing exists and the answer is 0.

## Coming Up With The Solution

### Example 1: seven of one kind

Take `KKKKKKK`. The counts for 0 to 7 mangoes are 1, 0, 1, 1, 1, 2, 2, 3. For 7 it is ways[5] + ways[4] = 2 + 1 = 3, namely 2+2+3, 2+3+2 and 3+2+2.

**Why this example?** With one kind only, every cut is allowed, so the pattern of the formula is easy to see.

### Brute force

Try both box sizes from the left and count the successful ends. The number of ways grows exponentially with the length.

### Optimal

Let `ways[i]` be the count for the first `i` mangoes, with `ways[0] = 1` for the empty row. The last box has 2 or 3 letters. If the last two letters are equal, every boxing of the first `i - 2` mangoes can be completed. If the last three are equal, every boxing of the first `i - 3` also works. Add the two, take the modulo, and move on. One pass over the string is enough.

## Writing The Solution

Read the input, call `countPackings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-row-same-kind-boxes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only two of the three letters for a box of 3, or keeping only one of the two choices.

**To count cuts of a string, ask which last piece is allowed and add the counts before it.**
