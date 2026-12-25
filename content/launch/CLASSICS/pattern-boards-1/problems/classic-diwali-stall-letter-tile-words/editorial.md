## Problem

**Count the different non-empty words that a bag of letter tiles can lay.**

```text
Input   Output
1       8
AAB
```

With tiles A, A and B there are 2 words of one letter, 3 of two letters and 3 of three letters, 8 in all.

## Understand The Problem

- A word may use only some of the tiles.
- Equal letters cannot be told apart, so their order among themselves does not count.
- Every bag is counted on its own.

> **Note:** The limit of 6 different letters keeps the answer in the hundreds of thousands.

## Coming Up With The Solution

### Example 1: two letters that repeat

Take the bag CCDD. First place C: the word C is counted, and the bag now has one C and two D. From there D gives CD, then C gives CDC. The same steps repeat under D as the first letter.

**Why this example?** Both letters repeat, so choosing tiles instead of letters would count most words four times.

### Brute force

Try every order of every group of tiles and keep the words in a set. Ten tiles give about 10 million orders for one bag, though many of them read the same.

### Optimal

Keep the number of tiles left for each letter. To fill the next place, try each letter that has a tile left, once. Placing it makes one new word, and then you continue from there with one tile less. After that, give the tile back. Two different paths always differ at some place, so no word is built twice.

## Writing The Solution

Read the input, call `countWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-diwali-stall-letter-ti-run]]

The time complexity is O(answer · k), k is the number of different letters and the extra space is O(n).

Common mistake: picking tiles by their index and hoping repeats will not matter. They do, and a set only hides the wasted work.

**Choose letters, not tiles, and duplicates never appear.**
