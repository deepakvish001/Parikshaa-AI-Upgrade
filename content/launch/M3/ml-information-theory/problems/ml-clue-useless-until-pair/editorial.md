## Problem

**Find the two clues that together tell the most bits about the hidden card.**

```text
Input     Output
1         0 1 0.000000000 0.000000000 1.000000000 1.000000000
8 3
0 0 0 0
0 0 0 0
0 1 1 1
0 1 1 1
1 0 1 1
1 0 0 1
1 1 0 0
1 1 1 0
```

Clues 0 and 1 tell nothing alone. Together they show whether they differ, and that is the card: 1 bit.

## Understand The Problem

- The first two numbers judge each clue alone.
- `extra` is what clue `b` adds once clue `a` is known.
- `alone_a` plus `extra` always equals `together`.

> **Note:** With few rounds and many values a pair looks better than it is: if every round has its own pair of values, the table settles the card by luck. Real projects check on fresh rounds.

## Coming Up With The Solution

### Example 1: two coins

Coins fall 00, 01, 10, 11, once each, and the card says "same" for 00 and 11. If the first coin is 0, the card is still half and half: 0 bits. Within that group the second coin settles it: 1 bit. The other group is alike, so extra is 1 and together is 1.

**Why this example?** It shows that a small number alone does not make a clue useless.

### Brute force

Walk over the rounds with dictionaries for every pair. With 120 clues and 3,600 rounds that is 7,140 pairs and almost 26 million rounds to count, too slow in plain Python.

### Optimal

Information is the entropy of the clue plus the entropy of the card minus the entropy of both. An entropy needs only counts. So code the values as one whole number, first value times the base plus second value, and count with `np.bincount`. The card's entropy is needed only once. The winner's `extra` is `together` minus `alone_a`.

## Writing The Solution

Read the input, call `best_clue_pair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m^2 n) and the extra space is O(n).

Common mistake: Keeping only the best single clue and seeking a partner for it. In sample 1 that keeps clue 2, and the pair 0, 1 is never tried.

**Judge a team by how it plays together.**
