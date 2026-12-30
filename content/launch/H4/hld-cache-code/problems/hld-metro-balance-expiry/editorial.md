## Problem

**Keep each balance until its own end, and hand over the dead ones in order.**

```text
Input          Output
9              a1 miss
10 4           b2 40
put 0 a1 250   b2 miss
put 0 b2 40    swept a1 b2
get 10 a1      swept a1
get 12 b2
get 13 b2
sweep 13
put 13 a1 90
sweep 40
```

`a1` and `b2` are stored in the same second, but `a1` ends at 10 and `b2` at 13. The `sweep` at 13 lists both, `a1` first. Its new balance from 13 lives until 23.

## Understand The Problem

- The end is worked out once, at the `put`. A read only compares.
- The jitter comes from the card's name, so every server gives the same card the same end, and a test can repeat it.
- 0 is a balance. Test for `None`, never for "false".

> **Note:** Nothing happens at the end itself. The class has no clock; a dead balance lies there until someone reads, puts or sweeps.

## Coming Up With The Solution

### Example 1: a card that is topped up in time

Take `life` 5 and `spread` 0. `put` at 0 pushes the pair (5, a). `put` at 3 pushes (8, a), and the dictionary now says 8. The `sweep` at 5 takes out (5, a), sees that the card's end is 8, and drops the pair only. The balance lives on until 8.

**Why this example?** Taking old pairs out of the middle of a heap is slow. Leaving them and checking them when they come up is cheap and safe.

### Brute force

Look at every balance in each `sweep`. For a few cards that is fine; for lakhs of cards each sweep stops the station's other work.

### Optimal

Two structures, each for one question. The dictionary answers "what is the balance and until when", the heap answers "who dies next". Each `put` adds one pair, and each pair leaves the heap once, so all sweeps together cost no more than the puts. The dictionary always has the last word about the end.

## Writing The Solution

Make one `BalanceCache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) per call, spread over the calls and the extra space is O(p) for p puts not yet swept.

Common mistake: Letting a read renew the life. It looks kind to busy cards, but it is these cards whose balance changes most, and their old balance would never be replaced. The life here is a promise about how old an answer can be.

**Fix the end when you store, shift it a little by key, and never let a read move it.**
