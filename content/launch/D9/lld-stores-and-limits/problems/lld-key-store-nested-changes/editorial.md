## Problem

**Keep keys with deadlines and take back all changes of a transaction, however deep it lies.**

```text
Input          Output
11             yes
a set tea 10   none
a begin        yes
a set tea 12   12
a begin        yes
a remove tea   12
a get tea      no
a rollback
a get tea
a commit
a get tea
a rollback
```

The inner transaction noted that `tea` was 12, so its rollback puts 12 back. The commit then closes the outer one, and the last rollback finds nothing open.

## Understand The Problem

- Value and deadline are one entry. They are stored, noted and put back together.
- An expired key is simply not there. Nobody has to delete it on time.
- The clock comes from outside, so a test can move it without waiting.

> **Note:** The notes are called an undo log. They hold what was, not what was done.

## Coming Up With The Solution

### Example 1: a shop's price list

`rice` is 40. A transaction opens and sets 45, noting 40. An inner one sets 50, noting 45, and sets `dal` to 90, noting that nothing was there. The inner commit hands both notes outwards: the outer one keeps its 40 for `rice` and takes the note for `dal`. An outer rollback gives `rice` 40 and no `dal`.

**Why this example?** It shows both cases of a commit: a key the outer transaction knows, and one it does not.

### Brute force

Copy all entries at each `begin`. With thousands of keys and a transaction that changes one, nearly all of that work is wasted.

### Optimal

Send every change through one private method. It notes the old entry in the innermost transaction, only if that key has no note yet, and then writes. A rollback writes the notes back without noting anything. A commit moves them outwards. As each store owns its entries and its stack, two stores never meet.

```text
   Store ------------------> «interface» Clock
   set, setFor, get             now()
   remove, keys                   ^
   begin, commit, rollback        |
     |          |              HandClock (the program's)
     | 0..*     | 0..*  a stack, the innermost on top
     v          v
   Entry <--- Undo notes: key -> the entry before, or nothing
   value, deadline
```

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a change, O(changed keys) for a rollback or commit and the extra space is O(n + changed keys).

Common mistake: Treating an inner commit as final. The outer transaction can still be rolled back, so its notes must learn what the inner one changed.

**To take a change back, remember what was there before the first touch.**
