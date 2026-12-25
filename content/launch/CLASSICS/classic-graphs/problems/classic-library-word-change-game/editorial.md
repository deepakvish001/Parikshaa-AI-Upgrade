## Problem

**Find the fewest one-letter changes from the start word to the goal word, using only cards in the box.**

```text
Input                           Output
cold warm                       4
6
cord card ward warm word wood
```

cold to cord to card to ward to warm takes 4 moves. All 4 letters differ, so no chain can be shorter.

## Understand The Problem

- Every word after the start must be on a card, and that includes the goal.
- A move changes one letter; letters are never added, removed or swapped.
- If no chain exists, the answer is `-1`.

> **Note:** Words are points of a graph, and you never need to build all its edges.

## Coming Up With The Solution

### Example 1: a chain with a detour

Start at pin, goal is den, cards are pan, pen, den and pit. From pin the cards one move away are pan, pen and pit. From pen one change gives den. That is 2 moves.

**Why this example?** The nearest looking words are tried together, so a useless branch like pit does not delay the answer.

### Brute force

Compare all pairs of cards and keep lowering move counts until nothing changes. With 20000 words that is 4 · 10^8 pairs in every round.

### Optimal

Search level by level. A word of length 8 has only 8 · 25 possible neighbours, so build each of them and look it up in a hash set of unused cards. Queue a card the first time and remove it from the set, because a later visit can only be longer. The first level that makes the goal is the answer.

## Writing The Solution

Read the input, call `minChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-word-change-ga-run]]

The time complexity is O(n · L² · 26) and the extra space is O(n · L).

Common mistake: returning the number of words in the chain instead of the number of moves, which is one less.

**Generate neighbours instead of searching for them when the alphabet is small.**
