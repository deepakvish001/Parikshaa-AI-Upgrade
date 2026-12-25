## Problem

**Put the deck in order with the fewest rounds of dealing onto `p` spots.**

```text
Input     Output
4 2       2
3 1 2 4   1 2 2 1
          1 1 1 1
```

With one round, equal spots reverse the order, so 1, 2 and 4 need three different spots, but there are two. With two rounds the order inside a pile comes back, and the groups {1, 2} and {3, 4} are enough.

## Understand The Problem

- Every pile is turned over by dealing, because a new card goes on top.
- The spots of different rounds are chosen together, so think of them as one code for each card.
- `0` is the answer when the deck is already right.

> **Note:** Being possible in `k` rounds does not make it possible in `k + 1`. A reversed deck with many cards needs one round, but may fail with two.

## Coming Up With The Solution

### Example 1: six cards on two spots

The deck is 3, 2, 1, 6, 5, 4. For one round, 1, 2, 3 lie from bottom to top, so they share a code, and so do 4, 5, 6. Two groups fit on two spots: deal 1, 1, 1, 2, 2, 2. For two rounds there would be five groups and only four codes.

**Why this example?** More rounds would be worse here.

### Brute force

Searching over all decks and all deals works for five or six cards only: there are `p^n` deals of each deck.

### Optimal

Fix `k`. Compare two cards after the last round: the last round where their spots differ decides, and every later round reverses it. So flip a digit when an odd number of rounds follows; then the codes, with the last round as the top digit, must not fall from 1 to `n`. Equal codes are reversed `k` times. So `v` and `v + 1` need different codes exactly when their first order is wrong for the parity of `k`. Count these groups, and take the first `k` with `p^k` at least that many.

## Writing The Solution

Read the input, call `dealPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:magician-deal-piles-fewest-rou-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: treating the piles like queues, and forgetting that each round turns them over.

**A round is one digit, and a reversal is one flip.**
