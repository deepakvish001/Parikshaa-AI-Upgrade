## Problem

**Find the position that has the most different beginnings among the codes.**

```text
Input   Output
3       1 2
ab
ac
b
```

The codes `ab`, `ac` and `b` give two beginnings at position 1 and two at position 2. The smaller position wins.

## Understand The Problem

- A beginning of length `d` needs a code with at least `d` letters.
- Codes that share a beginning count it once.
- Repeated codes change nothing.

> **Note:** The count can go down again at later positions, because short codes drop out.

## Coming Up With The Solution

### Example 1: three short codes

Take `dli`, `dls` and `bpl`. Position 1 has `d` and `b`. Position 2 has `dl` and `bp`. Position 3 has `dli`, `dls` and `bpl`, so the answer is position 3 with 3.

**Why this example?** The split happens late for two codes, so the widest position is not the first one.

### Brute force

For every position, collect the first `d` letters of each long code in a set. With one very long code and many positions this repeats a lot of copying.

### Optimal

A trie has one node for each different beginning, and the depth of the node is its length. Insert the codes and add 1 to the counter of the depth each time a new node is made. At the end scan the counters from position 1 and keep the first largest value.

## Writing The Solution

Read the input, call `widestPosition`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-codes-widest-letter-po-run]]

The time complexity is O(total length) and the extra space is O(26 · total length).

Common mistake: counting codes instead of nodes. Two codes with the same start must be one beginning.

**A node of a trie stands for exactly one beginning.**
