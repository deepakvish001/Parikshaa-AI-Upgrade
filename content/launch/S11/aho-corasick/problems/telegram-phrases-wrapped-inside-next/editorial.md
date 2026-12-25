## Problem

**Find the largest total fee of a row of greetings in which each is wrapped inside the next.**

```text
Input     Output
4         14
a 5
bab 2
xbabx 4
ba 10
```

`xbabx` holds `ba` with `x` before it and `bx` after it. Their fees add to 14, and no other row is richer.

## Understand The Problem

- Wrapped means a letter of the bigger greeting on both sides.
- A greeting at the very start or very end of another does not count by that place, but may count by another place.
- The total can pass 32 bits.

> **Note:** Every occurrence of a greeting in B is a suffix of some prefix of B.

## Coming Up With The Solution

### Example 1: a suffix that is worth more

Take `a` with fee 9, `ba` with fee 1 and `xbay` with fee 2. `ba` is wrapped in `xbay`, and `a` is wrapped in it too. `a` is only a suffix of `ba`, so it is not wrapped in `ba`. The best is `a`, `xbay` with 11, not 3.

**Why this example?** The longest greeting found at a point is not always the richest one, so the values must be carried along the whole failure chain.

### Brute force

Sort by length and test each pair with a substring search. With 40000 greetings that is 800 million tests.

### Optimal

An occurrence of A in B with a letter on each side ends at a proper prefix of B, and is a proper suffix of that prefix, so it does not start at the first letter. Proper suffixes that are trie nodes are found through failure links. In breadth-first order keep `ending[u]`, the best bundle whose last greeting is a suffix of node u, and `inside[u]`, the largest `ending[fail]` seen on the path from the root to u. A greeting at node u is worth its fee plus `inside[parent]`. Then `ending[u]` is the larger of that and `ending[fail]`.

## Writing The Solution

Read the input, call `bestBundle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegram-phrases-wrapped-insid-run]]

The time complexity is O(L · 26), L is the total length and the extra space is O(L · 26).

Common mistake: using only the nearest greeting on the failure chain. A shorter one that sits at its end is not wrapped inside it, so it can be worth more.

**A trie node has two sources: its parent for places earlier in the word, its failure link for places that end here.**
