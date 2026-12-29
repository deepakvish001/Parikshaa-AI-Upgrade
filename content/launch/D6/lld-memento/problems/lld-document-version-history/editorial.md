## Problem

**Keep all versions of a document as differences, and still show, visit or drop any of them.**

```text
Input               Output
9                   1
write intro hello   2
write body old      body:new
commit              3
write body new      body:old intro:hello
commit              body:new intro:hello
stored 2
size
rebuild 1
now
```

The first commit stores two changes, the second one. Rebuilding version 1 replays only the first list.

## Understand The Problem

- A version is not a document in the vault. It is a list that has a meaning only after all lists before it.
- The working copy belongs to `History`; everything else must be read from the vault, since the program may start a new `History`.
- A difference is taken between two documents, never collected from the calls of `write`.

> **Note:** This is a memento kept as a delta: small to store, with the cost moved to rebuilding.

## Coming Up With The Solution

### Example 1: one section, three versions

Version 1 says `a:x`, version 2 `a:y`, version 3 `a:x` again. Drop version 2. The document before it is `a:x`, and version 3 is `a:x` too, so version 3 keeps an empty list and still rebuilds rightly.

**Why this example?** Joining the two lists would keep two changes that together do nothing.

### Brute force

Store the full document each time. It is the simplest history, and a fair choice for small documents, but one new word in a hundred sections stores a hundred texts.

### Optimal

Write two helpers: `at(version)` replays lists from the vault, `difference(old, new)` lists what changed. Then `commit` is a difference from the newest version, `goTo` is `at`, and `drop` is a difference between the version before and the one after.

```text
   History  --------------------->  «interface»
   working copy                       Vault
   write, erase, now                put, get
   commit, rebuild                  remove, versions
   goTo, drop                          ^
     |                                 |
     | makes and replays          the program's vault
     v                                 |
   Change  <---------------------------+
   section, text     0..* for each version
   ("" = erased)
```

## Writing The Solution

Make one `History`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) to rebuild from c stored changes, plus sorting the sections and the extra space is O(c).

Common mistake: Comparing a commit with the version you visited last. The new list is replayed on top of the newest version, so it must be the difference from that one.

**A difference is only right together with the document it was taken from.**
