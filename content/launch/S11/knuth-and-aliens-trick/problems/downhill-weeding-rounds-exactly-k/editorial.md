## Problem

**Choose exactly k downhill rounds that share no field and make the total profit as large as possible.**

```text
Input        Output
5 2          18
3 4 5 6 -2
1 1 2 2
```

The rounds 1, 2, 4 (profit 13) and 3 (profit 5) give 18. Field 5 would only lose 2.

## Understand The Problem

- A round is a path that goes from a field down to one of its descendants.
- Exactly `k` rounds are needed, even when some of them lose money.
- Fields outside all rounds add nothing.

> **Note:** The count k is what makes it hard. A table with the count inside is n times k.

## Coming Up With The Solution

### Example 1: a small fork

Take field 1 with profit 2 and two children with profits 6 and 7. With one round, take 1 and the child with 7, giving 9. With two rounds, take 1 and 7, then 6 alone, giving 15. With three, every field alone also gives 15. The extra profit per round is 9, then 6, then 0.

**Why this example?** It shows that each new round adds no more than the one before.

### Brute force

Try every role for every field and keep those with k starts. It is exponential. A tree DP that stores the count needs about n times k steps, 2.5 billion here.

### Optimal

The best profit is concave in the number of rounds. So charge a fee for each round and drop the count. Going from the last field to the first, keep the best of each subtree and the best when a round starts at the field: its own profit, the sum of its children's bests, plus either a new fee or the best extension through one child. Binary search the smallest fee whose fewest rounds is at most k. The answer is the score plus fee times k.

## Writing The Solution

Read the input, call `bestRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:downhill-weeding-rounds-exactl-run]]

The time complexity is O(n log S), S is the range of the fee and the extra space is O(n).

Common mistake: Adding fee times the number of rounds found instead of fee times k.

**When exactly k is too costly to store, price one unit and search the price.**
