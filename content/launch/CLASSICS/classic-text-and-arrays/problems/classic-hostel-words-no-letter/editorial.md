## Problem

**Find the largest product of lengths over two words that have no letter in common.**

```text
Input   Output
4       16
kite
bulb
tea
ox
```

`kite` and `bulb` have no common letter and both have length 4, so they score 16.

## Understand The Problem

- A pair needs two different lines of the input.
- One common letter is enough to forbid a pair.
- The score uses the full length, repeats included.

> **Note:** The longest word is not always in the best pair.

## Coming Up With The Solution

### Example 1: three words with one long overlap

Take `dosa`, `roti` and `kulcha`. `dosa` and `roti` share `o`. `roti` and `kulcha` share nothing, so they score 4 × 6 = 24. `dosa` and `kulcha` share `a`. The answer is 24.

**Why this example?** It shows that each pair must be tested, and that one shared letter blocks it.

### Brute force

For each pair compare every letter of one word with every letter of the other. With long words this repeats the same work for every pair and can take hundreds of millions of steps.

### Optimal

Which letters a word has can be stored in 26 bits of one integer. Build this mask once for each word, in total time equal to the total length. Then every pair needs only one AND, and there are about 500000 pairs.

## Writing The Solution

Read the input, call `bestPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-words-no-letter-run]]

The time complexity is O(total length + n^2) and the extra space is O(n).

Common mistake: using the number of different letters as the length of the word.

**A small alphabet turns a set into an integer.**
