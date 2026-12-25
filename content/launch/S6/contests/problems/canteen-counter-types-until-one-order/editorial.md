## Problem

**For each student in turn, find how many letters of the name are typed before only their order is left on the screen.**

```text
Input   Output
4       4 3 1 1
ravi
raj
meena
ravi
```

The first ravi has a twin still waiting, so no start of the name is unique and 4 letters are typed. For raj the starts r and ra are also in the last ravi, but raj is not. meena and the last ravi need one letter.

## Understand The Problem

- The screen holds only orders that are still waiting.
- If a start never becomes unique, the whole name is typed.
- The answer is at least 1 for everyone.

> **Note:** A student who has left no longer matters for anyone who comes later.

## Coming Up With The Solution

### Example 1: a short name inside a long one

Take orders `bo`, `bobby`, `ali`. For bo, the starts b and bo are also in bobby, so 2 letters are typed. bo then leaves. For bobby, no other waiting name starts with b, so 1 letter. ali needs 1 letter.

**Why this example?** The same pair of names gives a long answer for one student and a short answer for the other.

### Brute force

For each student, test longer starts against every later name. With 100000 names this is billions of comparisons.

### Optimal

Put every name in a trie and keep in each node the number of waiting names that pass through it. When a student is served, walk the name and subtract 1 from each node. The first node that drops to 0 belongs to nobody else, so typing stops at that depth. If no node drops to 0, the whole name is typed.

## Writing The Solution

Read the input, call `lettersTyped`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-counter-types-until-on-run]]

The time complexity is O(total length) and the extra space is O(26 · total length).

Common mistake: building the counts once and never subtracting, which gives answers that are too long.

**A trie with counters supports removing words as easily as adding them.**
