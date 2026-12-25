## Problem

**How do you rearrange and search a table of string pointers without touching the text?**

```text
Input            Output
3 3 3            1
poha upma idli   upma
1 2 3            upma poha idli
3 3 3            idli idli idli
1 1 1 2
2 1 idli
3 1 1
```

The swap exchanges the first two pointers of board 1. Then one day shows idli, day 1 shows upma, and board 2 is as before.

## Understand The Problem

- Each day is a `char *`, so two days can hold the same address.
- `strcmp` compares the letters; `==` compares only the addresses.

> **Note:** the word you count is stored in a different buffer from the cards, so `==` would never match it.

## Coming Up With The Solution

### Example 1: a shared card

Take cards `tea` and `jam`, with day 1 pointing to `tea` and day 2 to `jam`. To swap them, keep the address in day 1 in a `char *`, copy day 2 into day 1, then copy the kept address into day 2. The cards themselves still say `tea` and `jam`, so a second board that points to `tea` still shows `tea`.

**Why this example?** it shows that moving addresses is safe for everyone who shares the text, while moving letters is not.

### Brute force

Store a card number for every day and compare the names behind the numbers. It does the same work, only with indexes in place of pointers, and it is fast enough here.

### Optimal

A swap is three pointer assignments, whatever the length of the names. A count walks the `n` entries and calls `strcmp` for each; the answer of `strcmp` is `0` only when the two strings are equal to the last letter.

## Writing The Solution

Read the input, call `swap_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: copying the letters with `strcpy` to swap two days. Every other day that points to those cards changes too. Another one is comparing only the first few letters.

**A table of strings holds addresses: rearrange the addresses, leave the text alone.**
