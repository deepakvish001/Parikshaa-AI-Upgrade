## Problem

**Keep texts as joined runs that share styles, and free a style with its last run.**

```text
Input                   Output
8                       namasteji:serif/12
append namas serif 12   yes
append teji serif 12    nama:bold/12 steji:serif/12
runs                    yes
format 1 4 bold 12      namasteji:bold/12
runs                    2 1 1
format 5 9 bold 12
runs
pool
```

The first format cuts one run into two and makes bold/12. The second leaves no run for serif/12. So two styles were made, one dropped, one is in use.

## Understand The Problem

- A run is letters and one reference to a style. That reference is one use.
- Texts know their runs; only the pool knows the uses of all texts.
- Joining is a rule for every edit, also for `erase`, where nothing new comes in.

> **Note:** This is a flyweight with reference counting: sharing needs an owner who knows when the last user has gone.

## Coming Up With The Solution

### Example 1: two notes on one desk

Note one is `hello` in mono/9 and note two is `bye` in mono/9: one style, two uses. Format all of note one to bold/9: bold is made, mono falls to one use and stays. Erase note two: mono falls to zero and is dropped.

**Why this example?** The second note keeps a style alive that the first one has given up.

### Brute force

Search all runs of all texts after each edit for styles that nobody uses. The pool must then know every text, and each small edit pays for all of them.

### Optimal

Every edit is the same step: build the new pieces, then set them. `format` is left part, new middle, right part; `erase` is left and right. One private method joins neighbours, holds the new runs' styles and then releases the old ones. So the rules stand in one place, and no edit can forget one.

```text
 StyledText (many) ------------> StylePool -----> «interface»
 append, format, erase, runs     get, hold,       StyleMaker
   |                             release, size     make, drop
   | 0..* in order                 |
   v                               | one for each font and size,
 Run                               | with the number of runs
 letters                           v that use it
 style (one counted use) ----> «interface» Style
                               name()
```

## Writing The Solution

Make one `StyledText`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for an edit, n letters of this text and the extra space is O(n).

Common mistake: Releasing first, or building `format` from an erase and an insert. The count touches zero for a moment, and a style still in use is dropped and made anew.

**Take hold of the new before you let go of the old.**
