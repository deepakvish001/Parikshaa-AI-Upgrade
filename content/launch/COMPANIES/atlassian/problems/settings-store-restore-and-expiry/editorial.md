## Problem

**Answer reads and counts on a settings store that can jump back to old states while entries expire.**

```text
Input        Output
6            50
SET 1 50 3   NONE
SET 2 70 9   0
GET 1
GET 1
RESTORE 1
COUNT
```

The first `GET` at command 3 finds key 1 alive, the one at command 4 does not. Command 5 returns to state 1, where the only key has already expired.

## Understand The Problem

- State `x` is the store just after command `x`.
- Expiry is fixed when the value is stored, so a restore does not renew it.
- Only `GET` and `COUNT` print.

> **Note:** All commands are known before we answer, so the order in which we compute them is free.

## Coming Up With The Solution

### Example 1: going back after an edit

Store key 5 for 10 commands, then key 6 for 10, then restore state 1 and count. State 1 has only key 5, so the count is 1.

**Why this example?** It shows that a restore removes what was added later, without touching the clock.

### Brute force

Walk back through the chain of states for every question. A long chain of 30000 writes and 30000 questions is about nine hundred million steps.

### Optimal

Make state `i` a child of state `i-1`, or of state `x` for a restore. A depth first walk with one shared store applies a `SET` when it enters a node and puts the old entry back when it leaves. A read at node `i` uses the clock value `i`. For `COUNT`, a Fenwick tree over expiry times tells how many stored entries have expiry at most `i`; subtract that from the store's size.

## Writing The Solution

Read the input, call `runStore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:settings-store-restore-and-exp-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: Giving a restored value a new life. Its expiry was fixed when it was written.

**When old versions can be revived, draw the versions as a tree and answer them offline.**
