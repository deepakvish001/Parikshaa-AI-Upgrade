## Problem

**Turn the family around, so that reading is on top and only a real draft can be written.**

```text
Input                     Output
7                         added
draft plan                added
write plan buy chalk      done
write plan call the bus   no-line
replace plan 1 buy pens   buy pens / call the bus
replace plan 3 go home    plan
read plan
find bus
```

The first line becomes `buy pens`. There is no third line, so that wish is refused. The word `bus` stands in the second line of `plan`.

## Understand The Problem

- Everything here can be read, and only a draft can be written: the common part is `lines()`.
- "New list" protects the paper from the caller, and a sealed copy from its source.
- A copy remembers lines, a view remembers a paper.

> **Note:** A read-only class under a writable one always has to refuse something. The other way round, nothing is refused.

## Coming Up With The Solution

### Example 1: a list for the school trip

A draft holds `tickets`. We seal it, open a view of the seal, and add `water` to the draft. The view still shows only `tickets`, because its source is the sealed paper.

**Why this example?** It shows that copies and views work on each other and not only on drafts.

### Brute force

One `Document` with a `readOnly` flag. Each writing method tests the flag, and each caller must be ready for a refusal that no type announces.

### Optimal

`Draft` alone implements `Writable`. `SealedCopy` and `LiveView` implement `Readable` and take a `Readable`, so they can be stacked in any order. `Shelf` calls `lines()` and nothing else, so it also finds words in the program's `Notice`.

```text
  Shelf ------------------> «interface» Readable
  add, withWord      0..*         lines()
                              ^    ^    ^    ^
                              |    |    |    |
        «interface» Writable -+    |    |    +- Notice (the program's)
           add, replace            |    |
                ^                  |    +- LiveView
                |                  |       asks any Readable
              Draft                +- SealedCopy
              own lines               own lines
```

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all words) for a search and the extra space is O(lines of every copy).

Common mistake: Keeping `SealedCopy` under `Draft` to save ten lines of code. It also inherits the wish to write, and every caller pays for that.

**Put the smaller promise on top and let the children add to it.**
