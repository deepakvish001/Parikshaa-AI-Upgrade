## Problem

**Buy machines and their attachments within `B` for the most benefit.**

```text
Input    Output
4 4 10   80
4 10
5 30
2 5
3 0
1 3 40
1 3 30
2 4 20
4 2 25
```

Machine 1 and its two attachments cost exactly 10 and give 80, more than any plan with machine 2.

## Understand The Problem

- Every good is bought at most once.
- An attachment needs its machine, and a machine needs nothing.
- A machine may give 0 benefit and still be worth buying.

> **Note:** The choice for an attachment depends on the choice for its machine.

## Coming Up With The Solution

### Example 1: a machine that is only a doorway

Budget 5. Machine 1 costs 3 with benefit 0, and its attachment costs 2 with 20. Machine 2 costs 5 with 12. Buying machine 1 with its attachment gives 20, so it beats 12.

**Why this example?** A rule that skips weak machines would miss the answer.

### Brute force

Try buy or skip for every good and drop the plans that break the rule. With 1000 goods this is impossible.

### Optimal

Take the machines one at a time. `best[c]` is the answer for the machines already handled. For the next machine build `take`, where `take[x]` means the machine is paid for and `x` more money is used by earlier machines and its own attachments. It starts as `best[x]` plus the machine's benefit. Run the 0/1 loop over its attachments on `take`. Then `best[c]` becomes the larger of itself and `take[c - cost]`. Every good is processed once over at most 5000 budgets.

## Writing The Solution

Read the input, call `bestGain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farm-machines-and-their-attach-run]]

The time complexity is O((n + m) · B) and the extra space is O(B + m).

Common mistake: forming one group per attachment with the machine included. Then two attachments pay for the machine twice.

**For items that need a parent, pay for the parent first, then choose its children freely.**
