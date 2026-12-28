## Problem

**Grow song lines word by word, keep only a few each round, and return the finished line with the best score for its length.**

```text
Input            Output
1                -80.000000 2 1 2
3 0 2 2 5 1
-900 -100 -160
-900 -40 -60
0 0 0
```

Both finished lines have total -160. One has a single word, the other two, so the second scores -80 and wins.

## Understand The Problem

- The totals are whole numbers, so ties in a round are exact.
- A line that ends uses one of the round's places.
- The length rule is never used to choose lines inside a round.

> **Note:** This search can miss the best line. A road dropped in an early round never comes back, however good its rest would have been.

## Coming Up With The Solution

### Example 1: two words and an end mark

With width 1 from `start`: word 1 costs 30, word 2 costs 35, so word 1 stays. Every way on from word 1 costs at least 90, but the end after word 2 costs 5. Width 1 finishes with -120, width 2 also sees -40.

**Why this example?** One extra place was enough to save the better line.

### Brute force

Listing all lines of 20 words from 300 is impossible. Even a round should not copy each new line, when only a few are kept.

### Optimal

Add the totals of the open lines to their rows of the table. A stable sort of this flat table, largest first, follows the tie rule by itself, because places run by open line and then by word. Split the first `width` places into finished and open. After the last round, divide by the length power and take the first largest.

## Writing The Solution

Read the input, call `finish_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit · width · V · log(width · V)) and the extra space is O(width · (V + limit)).

Common mistake: Stopping at the first finished line. It is often the shortest, and the length rule may prefer a later one.

**Keep a few roads open, put the finished ones aside, and compare fairly at the end.**
