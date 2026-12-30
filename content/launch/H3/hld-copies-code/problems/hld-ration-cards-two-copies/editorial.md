## Problem

**Keep a tree of hashes true after each change, and use it to find differing cards with a small number of questions.**

```text
Input        Output
9            194258972 194258972
4            cards -
roots        asked 1
both 1 20    cards 2
compare      asked 4
block 2 35   cards -
compare      asked 1
fix 2        117523148 117523148
compare
roots
```

Only card 2 of 4 differs. The way down is root, right half, leaf, and 4 hashes show it.

## Understand The Problem

- A leaf stands for one card, and every other part for all cards below it.
- A changed card changes only the hashes on its way to the root.
- An equal hash ends the search for all cards below it at once.

> **Note:** With 4 cards the tree saves nothing. With 1024 cards and one difference it asks for at most 21 hashes instead of 1024.

## Coming Up With The Solution

### Example 1: one difference among 8 cards

Say card 5 differs, which is part 13. Ask 1: different. Ask 2: the same, so 3 differs. Ask 6: different, so ask 7: the same. Ask 12: the same, so 13 differs. It is a leaf: card 5. That is 5 hashes.

**Why this example?** It shows both savings: 3 and 13 were never asked for, and nothing was asked below 2 or 7.

### Brute force

Send the hash of every card. It finds the same cards, but the price is `size` hashes each time, also on a day when nothing is wrong.

### Optimal

Store the hashes in a list where the halves of `p` are `2p` and `2p + 1`. A `put` sets the leaf and then mends each part above it, up to 1. The search holds the parts of one level that are known to differ and builds the next level from them. Left is taken before right, so the cards come out sorted.

## Writing The Solution

Make one `Copy`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log size) per put; O(d log size) per compare with d differing cards and the extra space is O(size).

Common mistake: Mending only the part next above the leaf. The root then stays as it was, and a compare that starts at the root reports two equal copies while they differ.

**Equal hashes let you skip whole parts, so the price follows the number of differences and not the size of the list.**
