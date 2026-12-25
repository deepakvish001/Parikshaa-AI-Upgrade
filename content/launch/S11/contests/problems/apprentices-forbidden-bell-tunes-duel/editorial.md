## Problem

**For each opening, say whether the player to move wins, loses, or draws, and in how many strikes.**

```text
Input   Output
2 4 5   LOSE 5
aa      WIN 2
aba     WIN 4
abb     LOSE 3
bbb     LOSE 1
-
a
b
bb
ab
```

In sample 1 the tune `ab` is already lost for the player to move, because both bells finish a phrase. Working back from such positions gives the other answers, up to `LOSE 5` for the empty tune.

## Understand The Problem

- A banned phrase counts only as letters next to each other.
- The player who completes a phrase loses.
- The future depends only on the longest ending of the tune that starts some phrase.

> **Note:** The tune grows without limit, but the number of different futures is at most the total length of the phrases plus one.

## Coming Up With The Solution

### Example 1: two bells, two short phrases

Ban `b` and `aaa`. Striking `b` loses at once, so only `a` is used. From an empty tune the first player strikes `a` and the rival strikes `a`. Now both bells finish a phrase, so the first player makes the losing strike. It is strike number 3, so the empty tune is `LOSE 3`.

**Why this example?** It shows that a strike that loses at once is never a choice for a winner, and that forced lines can be long.

### Brute force

Keep the beginnings of all phrases and sweep over them again and again for lengths 1, 2, 3. A forced line of 60000 strikes needs 60000 sweeps of 60000 states, far too slow.

### Optimal

Build the automaton with fail links and mark every node whose ending is a banned phrase. Those nodes mean the last mover has lost, so the player to move there has already won. Go backwards: a node with a move to a losing node wins; a node whose moves all reach winning nodes loses, one strike after the last of them. Process in queue order so the lengths are right. Then walk each opening.

## Writing The Solution

Read the input, call `bellDuel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apprentices-forbidden-bell-tun-run]]

The time complexity is O(k · P + total opening length), P is the total length of the phrases and the extra space is O(k · P).

Common mistake: Using a depth first search with a memo. The graph has cycles, so a node that is still open gets a wrong value.

**Games on a graph with cycles are solved backwards from the end.**
