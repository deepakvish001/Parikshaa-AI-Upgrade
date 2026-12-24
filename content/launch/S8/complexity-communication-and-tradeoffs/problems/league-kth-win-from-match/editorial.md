## Problem

**For each question, find the match of a team's k-th win from match l onwards.**

```text
Input       Output
5 4         4 -1 1 -1
2 1 2 2 1
2 2 2
1 1 3
2 1 1
3 1 1
```

Team 2 won matches 1, 3 and 4. The question `(2, 2, 2)` looks from match 2, where its wins are 3 and 4, so the answer is 4.

## Understand The Problem

- `winner` is fixed. Only the questions change.
- Match `l` itself counts.
- Too few wins means `-1`.

> **Note:** One question is easy with a loop. The follow-up is many questions, and that changes the design.

## Coming Up With The Solution

### Example 1: one team with a gap

A team won matches 2, 5, 9 and 12. For `l = 4` and `k = 2`, the first entry that is at least 4 is 5. One step ahead is 9, so the answer is 9. For `k = 4` we step past the end, so the answer is `-1`.

**Why this example?** It shows the search for the start and the jump as two separate steps.

### Brute force

Walk from match `l` and count wins of the team. It needs no extra memory, but 30000 questions over 50000 matches is 1.5 billion steps.

### Optimal

Spend memory to save time. Make one list for every team and add each match number to its winner's list. All lists together hold `n` numbers, and each is already sorted. For a question, binary search the first entry that is at least `l`, move `k - 1` places, and check that you are still inside the list.

## Writing The Solution

Read the input, call `winMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:league-kth-win-from-match-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: searching for the first entry greater than `l`. That skips a win in match `l` itself.

**Say the trade-off aloud: O(n) more memory turns each question from O(n) into O(log n).**
