## Problem

**For a lineman at place p, count the matches he would win in the knockout held now.**

```text
Input     Output
4 3       1
6 2 5 1   2
2 3 0     0
2 1 0
2 2 0
```

Block maximums are 6 for places 1 and 2, and 5 for places 3 and 4. Place 3 first beats 1, then meets the block with maximum 6 and loses, so it wins 1 match.

## Understand The Problem

- A type 1 event changes one score. A type 2 event only asks.
- After round `r`, one lineman is left from every block of `2^r` places.
- The opponent in round `r` is the winner of the neighbouring block.

> **Note:** Matches change no score, so the winner of any block has simply the largest score of that block.

## Coming Up With The Solution

### Example 1: eight places

Take scores 4, 7, 2, 2, 9, 1, 3, 3 and ask about place 2. It beats 4. Its next opponent comes from places 3 and 4, with maximum 2, so it wins again. Then places 5 to 8 have maximum 9, which is larger than 7. The answer is 2.

**Why this example?** It has two wins and then a loss, so it shows where the walk has to stop.

### Brute force

Play the whole contest for every question. That is about n matches each time, and 16384 places times 20000 questions is over 300 million matches.

### Optimal

We do not need the matches inside the other block, only its maximum. Store the maximum of every block in a tree of size `2n`. Start at the leaf of `p`. The number `v ^ 1` is the sibling block. If its maximum is larger than the score of `p`, stop. If it is equal and `p` is in the right child (`v` is odd), stop. Else add one win and go to the parent. A score change updates only the blocks on one path.

## Writing The Solution

Read the input, call `roundsWon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lineman-knockout-rounds-won-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: treating equal scores the same on both sides. The left lineman goes on, so the side matters.

**When only the maximum of the other half matters, one walk from leaf to root answers the question.**
