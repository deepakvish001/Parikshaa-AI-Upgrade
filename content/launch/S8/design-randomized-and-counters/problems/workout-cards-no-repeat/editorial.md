## Problem

**Deal exercise numbers without repeats, using the given random rule.**

```text
Input   Output
3 1 6   2
D       1
D       3
D       2
D       2
R
D
```

With 3 cards the draws read places 1, then 0, then 0, giving 2, 1 and 3. The deck is then fresh, and drawing goes on.

## Understand The Problem

- `state` moves forward only on `draw`.
- A deck becomes fresh after its last card or on `restart`.
- The same seed always gives the same cards, which is why tests can check them.

> **Note:** The product `state × 48271` is larger than 32 bits, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a deck of 4 with chosen places

Cards are 1, 2, 3, 4. Suppose a draw reads place 1: the answer is 2 and card 4 moves there, giving 1, 4, 3. If the next draw reads place 2, the answer is 3 and the deck is 1, 4.

**Why this example?** It shows how the row stays without gaps.

### Brute force

Write down every change and search that record to read a place. With 50000 draws this is billions of steps. Building a real list of 10^9 cards is also impossible.

### Optimal

q draws change at most q places. All other places still hold p + 1. So store just the changed ones in a map. To draw, read place p and place left - 1 through the map, write the second card into p, and reduce left. For a fresh deck, set left to n and clear the map. Each call takes O(1) on average.

## Writing The Solution

Make one `WorkoutCards`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:workout-cards-no-repeat-run]]

The time complexity is O(1) average per call and the extra space is O(min(q, n)).

Common mistake: resetting `left` but not the map, so old moved cards appear in the new deck.

**A huge array that is mostly untouched can be a small map.**
