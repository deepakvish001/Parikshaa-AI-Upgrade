## Problem

**Find the fewest notes, paid and returned together, so that paid minus returned is `x`.**

```text
Input    Output
3 9      2
1 5 10
```

A 10 note and a 1 note back make 9 with only 2 notes. Paying 9 directly needs 5 + 1 + 1 + 1 + 1.

## Understand The Problem

- Both sides use the same note values.
- A returned note counts as a note too.
- If no mix gives `x`, print -1.

> **Note:** The direct coin table is not enough, because the best payment may overpay and take money back.

## Coming Up With The Solution

### Example 1: notes of 8 and 3, amount 5

Paying alone can never make 5. Return nothing: 5 is impossible. Return 3: pay 8, which is one note plus one note, so 2 notes. That is the answer.

**Why this example?** Without change the payment does not exist at all, yet with change it takes two notes.

### Brute force

Search over the net amount, one note at a time, keeping it between minus `V` and `x + V`, where `V` is the largest note. It is correct, since the notes can be ordered to stay in that range.

### Optimal

Suppose `r` rupees come back. Then Kavya pays `x + r`, and the best count is `fewest[x + r] + fewest[r]`. Some best payment has `r` at most `V²`: if both sides held `V` or more notes, a group from each side would have equal sums and could be removed. So build the table up to `x + V²` and try every `r`.

## Writing The Solution

Read the input, call `fewestNotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-notes-with-change-back-run]]

The time complexity is O(n · (x + V²)) and the extra space is O(x + V²).

Common mistake: letting the seller return only one note, or limiting the table to `x`. Both miss payments where much change comes back.

**Two-way payment is two one-way tables joined by the returned amount.**
