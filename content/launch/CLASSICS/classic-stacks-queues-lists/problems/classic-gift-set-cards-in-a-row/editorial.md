## Problem

**Decide whether all cards can be split into packs of k numbers that follow each other.**

```text
Input         Output
6 3           YES
7 5 6 1 2 3
```

The smallest card is 1, so one pack is 1, 2, 3. The smallest card left is 5, so the next pack is 5, 6, 7. No card remains, and the answer is YES.

## Understand The Problem

- Every card must be used, so a leftover card means NO.
- Equal numbers can never be in the same pack.
- The order in the input means nothing.

> **Note:** If n is not a multiple of k, you can answer NO at once.

## Coming Up With The Solution

### Example 1: two packs that overlap

Take k = 3 and the cards 2, 3, 3, 4, 4, 5. The smallest is 2, so one pack is 2, 3, 4. Left are 3, 4, 5, which make the second pack. So the answer is YES.

**Why this example?** The numbers 3 and 4 are needed by both packs, so the counts matter and not only the different numbers.

### Brute force

Find the smallest card left in a plain list and remove it with the next k minus 1 numbers. With 80000 cards each search is long, and this repeats tens of thousands of times.

### Optimal

The smallest card left has no smaller neighbour, so it must begin its pack. So the choice is forced. Count every number and visit the numbers in increasing order. If c copies of v remain, then c packs begin at v, so subtract c from each of the next k numbers. If one has fewer than c, the answer is NO. An interviewer may then ask what changes if the packs may be longer than k.

## Writing The Solution

Read the input, call `canPack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-gift-set-cards-in-a-ro-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: starting only one pack for each different number, or only checking remainders.

**The smallest card has no choice, so follow it.**
