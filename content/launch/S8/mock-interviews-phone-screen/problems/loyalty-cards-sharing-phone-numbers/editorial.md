## Problem

**Group cards that share phone numbers, through chains too, and report the number of groups and the largest one.**

```text
Input   Output
4       2 3
11 12
13 14
14 12
15 15
```

Cards 1 and 2 have nothing in common. Card 3 holds one number of each, so it joins them into a group of 3 cards. Card 4 stays alone.

## Understand The Problem

- A card is linked to another if any one of its numbers matches.
- Sharing spreads along a chain.
- The size of a group is its number of cards, not of phone ids.

> **Note:** A card with two equal ids links nothing new but still counts as a card.

## Coming Up With The Solution

### Example 1: a late card that merges two groups

Take cards (1,2), (3,4), (4,1). After two cards there are two groups. The third card holds 4 and 1, one from each, so the groups become one. The answer is 1 customer with 3 cards.

**Why this example?** A method that only adds new cards to old groups fails here.

### Brute force

Compare each card with every earlier one and, on a match, rename the whole group. For 50000 cards that is about 1 billion comparisons.

### Optimal

Think of phone ids as points and each card as a line between its two points. Customers are the connected pieces. Union-find keeps them: each id points towards a leader, and joining two groups means pointing one leader at the other. Shorten paths while walking up. After all joins, find the leader of each card's first id and count cards per leader.

## Writing The Solution

Read the input, call `countCustomers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loyalty-cards-sharing-phone-nu-run]]

The time complexity is O((n + P) α), P is the largest phone id and the extra space is O(P).

Common mistake: never merging two groups that already exist. A card can connect them late.

**When sharing spreads through chains, use union-find.**
