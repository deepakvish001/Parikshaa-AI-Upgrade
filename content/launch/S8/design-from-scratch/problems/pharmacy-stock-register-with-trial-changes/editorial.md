## Problem

**Keep a register with nested trials that can be cancelled or kept.**

```text
Input      Output
10         1
set 5 10   2
begin      1
set 5 7    10
begin      1
set 8 4
commit
stocked
rollback
get 5
stocked
```

Medicine 5 is 10 before any trial. The outer trial sets it to 7, the inner one adds medicine 8 and commits. The outer rollback undoes both, so only medicine 5 with 10 remains.

## Understand The Problem

- Rollback and commit work on the latest open trial only.
- Commit is not final while an outer trial is open.
- `-1` as a stored value can mean "not in the register".

> **Note:** Ask whether trials nest and what commit means inside a nest. These two answers decide the design.

## Coming Up With The Solution

### Example 1: two edits of one medicine

Medicine 2 holds 30. Open a trial. Set it to 40 and note (2, 30). Set it to 50 and note (2, 40). Rollback takes the newest note first: back to 40, then back to 30. In the other order it would end at 40.

**Why this example?** One medicine edited twice shows that the order of undoing matters.

### Brute force

Copy the whole register at each begin. With 100000 medicines and 50000 trials, that is billions of copies, even if nothing was edited.

### Optimal

Keep the quantities and the count of stocked medicines. Keep a log of notes and a stack of marks. An edit inside a trial first notes the medicine and its old value. `begin` pushes the log length. Rollback pops notes until that length and writes each old value back. Commit pops the mark; the notes stay, and are thrown away only when no trial is left. Every note is undone at most once.

## Writing The Solution

Make one `StockRegister`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:pharmacy-stock-register-with-t-run]]

The time complexity is O(1) for each operation, counting each undone edit with the edit that made it and the extra space is O(q).

Common mistake: clearing the log on every commit, which breaks the outer rollback.

**Remember what you changed, not everything you have.**
