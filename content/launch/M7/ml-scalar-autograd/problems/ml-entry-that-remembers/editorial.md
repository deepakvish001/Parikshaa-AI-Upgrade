## Problem

**Build a number that keeps the two entries and the operation it was made from, and write its whole calculation as text.**

```text
Input       Output
2           78.000000 mul 6
5           (((4 + 2.5) * 3) * 4)
leaf 4      2.250000 mul 2
leaf 2.5    (-1.5 * -1.5)
add 0 1
muln 2 3
mul 3 0
2
leaf -1.5
mul 0 0
```

4 + 2.5 is 6.5, times the plain 3 is 19.5, times 4 is 78. The 3 became a leaf, so 6 entries stand behind the result.

## Understand The Problem

- `parents` holds the entries themselves, not their values. Only then can you walk further back.
- `how` tells which operation it was; from the value alone nobody can say.
- An entry used in two places is still one entry, and it is counted once.

> **Note:** The links always point back, from a result to what it was made from. That is the direction in which slopes will travel later.

## Coming Up With The Solution

### Example 1: a bill with one price used twice

Leaf 6. Then `6 + 1` makes 7 with the parents 6 and a new leaf 1. Then 7 times the first leaf makes 42 with the parents 7 and 6. The text is `((6 + 1) * 6)` and 3 + 1 = 4 entries are behind it.

**Why this example?** The leaf 6 shows up twice in the text and once in the count: the text is a tree, the entries are not.

### Brute force

Keep a finished text and a set of line numbers for every line of the tape. It works, but every line copies all the text before it, even when nobody asks for it.

### Optimal

Let each operation return a new `Entry` with the value, the pair of parents and the word. That is constant work. A plain number is wrapped into a leaf first, so the rest of the code sees entries only. The text comes from asking the left parent, then the right parent, and joining the two answers with the sign.

## Writing The Solution

Read the input, call `written_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + L) and the extra space is O(n + L).

Common mistake: Changing `self.value` inside `__add__` and returning `self`. The old entry is then lost, and everything made from it shows a wrong past.

**Never overwrite a number; make a new one that points back.**
