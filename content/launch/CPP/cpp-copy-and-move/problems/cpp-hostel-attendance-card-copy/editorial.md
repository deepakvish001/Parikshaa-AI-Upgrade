## Problem

**How should a card that owns an array be copied so that the two cards are independent?**

```text
Input     Output
3 3       9 13 1
2 1 3     2 6 0
1 2 1 9   6 13 6 6 6
3 2 1
3 1 1
```

All five cards start as `2 1 3`. Only card `2` gets `9` in slot `1`, so it reads `9`, total `13`, one edit; card `1` keeps `2`, total `6`, no edits.

## Understand The Problem

- Every new card after the first is made by your copy constructor.
- `edits` is part of the card, so it is copied too.
- The destructor frees the array, so no two cards may hold the same one.

> **Note:** a shared array is wrong twice: writes show up on both cards, and the memory is freed twice.

## Coming Up With The Solution

### Example 1: a copy, then a write on the source

Card `1` holds `4 4`. Copy it to card `2`: a new array `4 4` is made. Now write `0` into slot `1` of card `1`. Card `1` is `0 4`, card `2` is still `4 4`.

**Why this example?** the two cards have two arrays, so one write reaches only one of them.

### Brute force

Build a card of zeros and write each value into it from outside. It needs extra calls at every place a copy is made and cannot set the edit count honestly.

### Optimal

A copy constructor takes the source by `const` reference. It sets its own `n` and `edits` from the source, allocates `new int[other.n]` and copies the values one by one. The compiler calls it wherever a card is built from a card, so no caller has to remember anything. The destructor then safely frees each array once. A copy costs `n` steps.

## Writing The Solution

Make one `MealCard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `slots(other.slots)`, which copies the address and not the numbers.

**Who owns memory with `new[]` must write how that memory is copied.**
