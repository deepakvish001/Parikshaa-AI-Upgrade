## Problem

**Find the highest shared score of two cards and the number of pairs with it.**

```text
Input     Output
4 3       7 3
5 3 4
1 6 7 6
```

The cards are 1, 6, 7 and 6. The set of exhibits 1 and 2 is worth 7 and is on three cards, which give 3 teams.

## Understand The Problem

- A team scores only the stamps on both cards.
- Every mark is positive, so a bigger shared set always scores more.
- The number of teams can pass 32 bits.

> **Note:** A pair that shares a set exactly worth the best score is counted once, at that set.

## Coming Up With The Solution

### Example 1: two weaker stamps beat one strong one

Take marks 6, 4, 4 and cards 1, 1, 6, 6. Cards 1 and 1 share 6 marks. Cards 6 and 6 share 4 + 4 = 8. So the answer is 8 with 1 team.

**Why this example?** A greedy that takes the most valuable stamp first gets 6 here.

### Brute force

Scoring all pairs takes about 5·10^9 pairs for 10^5 visitors.

### Optimal

Ask about sets, not pairs. A set of exhibits can be a team's shared part only if two cards contain it. Count for every set the cards that contain it, adding one bit at a time. Among sets with two or more cards, take the largest total of marks. Marks are positive, so two cards that both contain such a best set share exactly that set, or they would score more. So add c(c−1)/2 for every best set, and no pair is counted twice.

## Writing The Solution

Read the input, call `bestTeams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stamp-cards-best-quiz-team-run]]

The time complexity is O(n + k · 2^k) and the extra space is O(2^k).

Common mistake: taking stamps greedily by marks, or counting only identical cards.

**Count the cards above each set, then read the answer from the sets.**
