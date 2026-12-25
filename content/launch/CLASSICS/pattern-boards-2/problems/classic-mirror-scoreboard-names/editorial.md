## Problem

**List every different palindrome that uses all letters of the string.**

```text
Input   Output
aabb    abba
        baab
```

The letters are two a and two b. A palindrome puts one of each on the left, so the only choices are ab and ba.

## Understand The Problem

- Every card is used exactly once.
- Equal letters cannot be told apart.
- A banner of odd length has one letter alone in the middle.

> **Note:** Two letters with an odd count would both need the middle place, so then the answer is `none`.

## Coming Up With The Solution

### Example 1: one odd letter

Take aaabb. The counts are a = 3 and b = 2, so only a is odd and goes to the middle. Half the cards are one a and one b. The halves ab and ba give ababa and baaab.

**Why this example?** It shows both the middle letter and that half of an odd count is rounded down.

### Brute force

Make every permutation of all n cards, keep the palindromes and remove repeats. For 16 cards there are trillions of permutations.

### Optimal

First count the letters and stop if two or more are odd. Then the first half fixes the whole banner. Give each letter half its count and backtrack: at each place try each different letter that still has a card. When the half is full, write half, middle and the reversed half. Trying letters, not cards, means no repeats ever appear.

## Writing The Solution

Read the input, call `listPalindromes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mirror-scoreboard-name-run]]

The time complexity is O((n/2)! · n) and the extra space is O(n) besides the output.

Common mistake: permuting the cards as if each one were different, which prints the same banner again and again.

**A palindrome is decided by its first half.**
