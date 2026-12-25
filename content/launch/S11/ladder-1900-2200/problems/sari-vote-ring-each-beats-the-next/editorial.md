## Problem

**Arrange all saris in a circle so that each one beat its right neighbour, or say it is impossible.**

```text
Input     Output
7         1 2 3 4 5 6 7
0111000
0011100
0001110
0000111
1000011
1100001
1110000
```

In sample 1 each of 7 saris beat the next three around a circle, so a ring exists. The program starts from sari 1 and lets the others in one by one, the first two as a pair.

## Understand The Problem

- `beat[i][j]` is `1` when sari `i` beat sari `j`.
- Every pair has one winner.
- The ring must use every sari once, and it closes.

> **Note:** If some group beat everyone outside it, no ring can ever leave that group and come back, so the answer is -1.

## Coming Up With The Solution

### Example 1: a three-way circle and a fourth sari

Let 1 beat 2, 2 beat 3, 3 beat 1. Sari 4 lost to 1 and beat 2 and 3. It both beat and lost to the ring, so find neighbours where the left one beat 4 and 4 beat the right one: 1 then 4 then 2. The ring is 1 4 2 3.

**Why this example?** It shows the simple insertion, which works whenever a sari has a win and a loss against the ring.

### Brute force

Try every order of the saris and check each. That is (n − 1)! orders.

### Optimal

Keep a ring. If an outside sari both beat and lost to saris in it, then somewhere around the ring a sari that beat it is followed by one that it beat, so insert it there. Otherwise every outside sari beats the whole ring or loses to the whole ring. If a loser beat some winner, put the loser then the winner between two neighbours of the ring: the ring beats the loser, the loser beat the winner, the winner beats the ring. If there is no such pair, the winners form a group that nobody outside ever beats, or the losers never beat anyone outside, so no ring exists. Each step grows the ring.

## Writing The Solution

Read the input, call `winningRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-vote-ring-each-beats-the-run]]

The time complexity is O(n^3) worst, O(n^2) typical and the extra space is O(n).

Common mistake: stopping with -1 when no single sari fits. The pair case is still possible.

**In a tournament, a cycle can always grow unless the saris split into a top and a bottom group.**
