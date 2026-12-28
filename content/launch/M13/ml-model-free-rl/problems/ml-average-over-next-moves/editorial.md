## Problem

**What scores does the player learn when it averages over its own next cards, and how will it play then?**

```text
Input         Output
1             2.000000 0.000000 1.647500
2 3 3         0.000000 3.000000 0.000000
0.5 0.9 0.3   0.800000 0.100000 0.100000
1 1 1         0.150000 0.850000 0.000000
1 1 0
0 0 4 1
1 1 6 -1
0 2 1 1
```

Situation 1 is worth 2.55 to this player and not 3, because it plays the poorer card 15 percent of the time.

## Understand The Problem

- A forbidden card has no share, and its 0 in the table means nothing.
- Best cards get a share from both parts.
- The habit is worked out again for each row, since the scores have moved.

> **Note:** A tie never changes the average, because tied cards have equal scores. It does change the habit that is returned, and that is where the tolerance matters.

## Coming Up With The Solution

### Example 1: one situation with a forbidden card

Cards 0 and 1 are allowed with the scores -4 and -2, card 2 is forbidden with 0, eps is 0.5. Each allowed card gets 0.25, and card 1, the best, gets 0.5 more. The chances are 0.25, 0.75 and 0, and the average is -1 - 1.5 = -2.5.

**Why this example?** Taking 0 as the highest score would leave no best card, and half of the chances would be lost.

### Brute force

Build the chances card by card and add up chance times score. With 20 cards this is short work for each row.

### Optimal

Write one helper for the habit of a situation: `eps` over the number of allowed cards, plus `1 - eps` over the number of best cards. For each row take the sum of chance times score in `z`, or nothing if the game is over, and move one score. At the end call the helper for every situation.

## Writing The Solution

Read the input, call `learn_cards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n C) and the extra space is O(R C).

Common mistake: Comparing scores with `==`. One step to 1.9 and two steps to 1.9 can differ in the last digit, and then one card takes the whole share.

**Do not wait for the next card; average over how you play.**
