## Problem

**Given two bags of words, what stays of the first and what is missing for the second?**

```text
Input                 Output
egg egg banana milk   left: banana=1 egg=1
egg milk milk         short: milk=1
                      pieces: 4 3
```

The store has two eggs, a banana and one milk. Dinner takes one egg and one milk, and the second milk is not there.

## Understand The Problem

- Every word is one piece, so the same word may come many times.
- An item with a zero count must not appear in the output.
- Alphabetical printing is done by the given program.

> **Note:** the difference has a direction, so the two results need two subtractions.

## Coming Up With The Solution

### Example 1: a small tiffin

Let the store be `idli idli idli vada` and the asked list `idli vada vada`. Counting gives idli 3 and vada 1 in the store, idli 1 and vada 2 asked. Store minus asked leaves idli 2; vada would be -1, so it is dropped. Asked minus store gives vada 1; idli would be -2, so it is dropped.

**Why this example?** the same item can be left over in one direction and missing in the other, never both.

### Brute force

Walk through the asked list and remove one matching word from a copy of the store each time. With 20000 words on each side, every search walks the list again, which is about 4 * 10^8 steps.

### Optimal

A `Counter` is a dictionary from item to number of pieces. Build one for the store and one for the asked list, each in one pass. The `-` operator on counters subtracts count by count and keeps only the positive ones, so `have - want` is what is left and `want - have` is what is short. The lists themselves are only read.

## Writing The Solution

Read the input, call `after_dinner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m + k log k) and the extra space is O(k).

Common mistake: using `subtract()`, which changes a counter in place and keeps zero and negative counts.

**Counters subtract like real stock: nothing goes below zero.**
