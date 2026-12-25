## Problem

**For each wish, find the last minute at which the cards that came so far can still change exactly the wished signals.**

```text
Input       Output
4 5         6
1 9 1 2 3   0
1 6 2 3 4   9
2 2 1 4
2 1 1
2 3 1 2 3
```

Cards {1, 2, 3} until 9 and {2, 3, 4} until 6 together change {1, 4}, so the first wish ends at 6. Nothing changes only signal 1. The last wish needs only the first card, so 9.

## Understand The Problem

- Using a card twice changes nothing, so only the set of used cards matters.
- Two cards together change the xor of their signals.
- The cards must all work in the same minute, so the shortest life counts.

> **Note:** Later cards do not count for a wish, even if they come before its answer.

## Coming Up With The Solution

### Example 1: a card that lives longer

Card {1, 2, 3} lives until 5 and sits at place 3. Now {1, 3, 4} until 9 comes and sits at place 4. Then {2, 3} comes as a pushed row with life 8. It meets place 3, lives longer and takes it. The xor of both rows is {1}, with life 5.

**Why this example?** The long row wins the place, and the pair that needs the old card keeps the old card's life. Nothing is lost.

### Brute force

Build a new basis from all working cards for each wish. With thousands of cards and thousands of wishes these are billions of word steps.

### Optimal

Keep one row and its last minute for each signal: the row sits at its highest signal. A new card goes from place to place. If a place is empty or its row is dead, the card stays. If the card lives longer, it takes the place and the old row goes on. Then xor both and continue with the shorter life. So at any minute the living rows make everything the living cards can. A wish can use the rows in only one way; the shortest life on that way is the answer. Rows are bitsets, so one xor is about 50 word steps.

## Writing The Solution

Read the input, call `lastMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signal-cards-that-run-out-run]]

The time complexity is O(q · n · n / 64) and the extra space is O(n · n / 64).

Common mistake: keeping the older row in its place. The wish then seems to die too early.

**When things run out, let the basis hold what lives longest.**
