## Problem

**After each layer, find the total length of all strings that do not occur although every shorter part of them does.**

```text
Input   Output
5 2     3
abaab   6
        7
        11
        12
```

After the last layer of `abaab`, exactly `bb`, `aaa`, `bab` and `aaba` are just missing, 12 letters together.

## Understand The Problem

- It is enough to test the string without its first letter and the string without its last letter.
- A letter that was never used counts with 1 bead.
- One new layer can remove some just-missing strings and create others.

> **Note:** The answer can pass 2^31.

## Coming Up With The Solution

### Example 1: a new letter after two equal ones

Take 2 types and the crystal `aab`. After `aa` the missing strings are `b` and `aaa`, 4 beads. After `b` comes, `b` is not missing any more, but `ba` and `bb` are. With `aaa` this gives 7 beads.

**Why this example?** The number goes up although one string left the list.

### Brute force

List all patterns after each layer and extend them. For 70000 layers there can be 2.4 billion patterns at the end alone.

### Optimal

Let `a + X + b` be just missing. `X + b` occurs without `a` before it, so `X` and `a + X` are in different states. So `a + X` is the shortest string of a state `v`, and `X` is the longest string of `link(v)`. State `v` gives `reads(link) - reads(v)` strings of length `len(link) + 2`. Keep the sum of these products, plus the unused letters. A new arrow from `p` changes the term of `p` and the terms of its kids, all by the same rule. A copied state takes over the term of the old one, whose own term becomes 0. At the end the new state adds its term. The automaton makes only `O(n)` such changes.

## Writing The Solution

Read the input, call `missingBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:just-missing-crystal-patterns-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: starting the copied state with no kids. The old state links to it at once.

**If an answer is a sum over the links, grow it together with the automaton.**
