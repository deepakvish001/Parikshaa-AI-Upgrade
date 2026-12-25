## Problem

**For every party, find the fewest parties in a ruling group that includes it.**

```text
Input     Output
4         2 2 2 3
5 2 4 1
```

There are 12 seats, so half is 6 and a group needs 7. The largest two parties hold 9, so no ruling group at all needs more than 2. The parties with 5, 4 and 2 seats can each be in such a pair. The party with 1 seat cannot, so its answer is 3.

## Understand The Problem

- A group must hold strictly more than half, so exactly half is not enough.
- Your party is forced into the group; the other members are free to choose.
- Answers are printed in the input order, not in sorted order.

> **Note:** The sum of all seats can reach 10^11, so it needs a 64-bit integer.

## Coming Up With The Solution

### Example 1: six parties with a tie

Take seats 7 4 4 4 2 1. The total is 22, so a group needs 12. The two largest give 11, not enough; three give 15, so k = 3. The parties with 7 and 4 seats get 3. The party with 2 seats joins 7 and 4 to make 13, so it gets 3. The party with 1 seat makes 12, which is also enough.

**Why this example?** Here even the smallest parties get k, so "outside the top k means k + 1" is wrong.

### Brute force

Try every set of parties and record its size for each member. That is 2^n sets, hopeless beyond about 20 parties. Building a group greedily for each party separately is O(n^2), still too slow for 100000.

### Optimal

Sort the seats from large to small and add them until the sum passes half; call the count k. No ruling group has fewer than k parties. Every party can be added to the top k, so no answer exceeds k + 1. If the party is among the top k, the answer is k. Otherwise the best group of k that holds it is the top k - 1 plus this party, so check that one sum.

## Writing The Solution

Read the input, call `smallestGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-majority-group-with-e-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating exactly half as a majority, or giving k + 1 to every small party without checking the sum.

**When one element is forced, fill the rest of the group with the largest ones.**
