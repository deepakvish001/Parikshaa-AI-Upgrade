## Problem

**Apply a group of changes completely or leave no trace of them.**

```text
Input             Output
10                queued
put a asha 100    yes
commit a          queued
take b asha 30    queued
put b ravi 30     100
get asha          yes
commit b          70
get asha          queued
take c asha 500   no
commit c          failed
state c
```

Before the commit of b, asha still has 100, and after it 70. Transaction c is refused and its state is `failed`.

## Understand The Problem

- `add` only queues. Whether a change is allowed is decided in `commit`, with the store of that moment.
- A change says with `false` that it did nothing, so there is nothing to undo.
- `Put` must know whether the key was there, because missing and 0 are different.

> **Note:** The changes are commands; the transaction is the one who queues them, runs them and takes them back.

## Coming Up With The Solution

### Example 1: a mess account

Rice stands at 50. A transaction puts rice to 40, puts dal to 6 and takes 100 rice. The last one is refused. Undo removes dal and sets rice back to 50. The store looks as if nobody had been there.

**Why this example?** One key existed and the other did not, so both kinds of undo are used.

### Brute force

Copy the store before each commit and restore the copy. It costs all the keys for one small change, and the diary of the program's `Note` gets no `back-` entries.

### Optimal

Each change knows how to apply and undo itself. The transaction goes through the queue, remembers what was made and walks back over it at a refusal. A small state word closes the transaction after its one end. New kinds of change need no new line in it.

```text
   Transaction -------- queue ------> «interface» Change
   add, commit,              0..*     apply(store): yes or no
   rollback, state                    undo(store)
        |                               ^      ^      ^
        |                               |      |      |
        |                              Put    Take   Note
        v                               |      |   (the program's)
      Store <---------------------------+------+
   has, get, set, remove
```

## Writing The Solution

Make one `Transaction`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a commit of k changes and the extra space is O(k).

Common mistake: Checking in `add` whether there is enough. Another transaction may take the money first, and the check is out of date.

**To promise all or nothing, remember every step you have made.**
