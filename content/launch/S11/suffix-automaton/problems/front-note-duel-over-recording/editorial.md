## Problem

**For each starting phrase, find the score difference when both add notes in front as well as possible.**

```text
Input   Output
cabab   1
4       1
3 3     1
2 2     0
4 5
1 1
```

`cabab` has `ab` twice, and `bab` and `cab` once. From `b` the only move is `ab`, worth 2. Kabir then takes 1 point, and playing `cab` ends the round. So Meera leads by 1.

## Understand The Problem

- Notes are added only in front.
- The points of a move are the count of the new phrase.
- A player who can move must move.

> **Note:** The value of a phrase is the best difference for the player to move.

## Coming Up With The Solution

### Example 1: a single long run

Take `dhaa`, and start with the last `a`. The first move gives `aa` (count 1), then `haa` is next (count 1), then `dhaa` (count 1). There is no choice, so the value is 1 - 1 + 1 = 1.

**Why this example?** A chain of forced moves with one count gives an alternating sum, so only its parity matters.

### Brute force

Search the game from the starting phrase. A recording of 100000 notes has billions of different phrases, far too many.

### Optimal

Adding a letter in front moves inside a state of the suffix automaton, or from a state to one of its children in the link tree. Inside a state the letter is forced and the count `c` stays the same. So let `T` be the value of the longest string of a state, where the real choice is. `k` letters shorter, the value is `T` for even `k` and `c - T` for odd `k`. A leaf has `T = 0`. For a parent, `T` is the best `c - value` over its children, taken at the child's shortest string. Process states from long to short. A round finds its state by binary lifting and applies the parity rule.

## Writing The Solution

Read the input, call `duelScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:front-note-duel-over-recording-run]]

The time complexity is O(26 · n + (n + q) log n) and the extra space is O(n log n).

Common mistake: counting one tree edge as one move. An edge may stand for thousands of notes.

**In a chain of forced moves of equal value, only the parity of its length matters.**
