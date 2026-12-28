## Problem

**Turn the chances given to the true letters into the size of an equally good even guess, for each message and for all letters.**

```text
Input                Output
2                    2.000000000 16.000000000
2                    3.363585661
3 1                  2.000000000
0.5 0.5 0.5 0.0625   2.000000000
1
2
1 0.25
```

Three chances of 0.5 are the same as guessing between 2 letters; the single 0.0625 is a guess among 16.

## Understand The Problem

- Only the chance of the letter that really came counts.
- The last number treats all letters alike, whatever message they are in.
- The answer is between 1 and 1,000,000, though the product inside can be far larger than a float holds.

> **Note:** This number is called perplexity, and language models are compared with it.

## Coming Up With The Solution

### Example 1: a good message and a bad letter

Message 1 has chances 0.5, 0.5 and message 2 has 0.125. Alone they give 2 and 8. Together the product is 2 x 2 x 8 = 32, and its cube root is 3.175. The mean of 2 and 8 would say 5.

**Why this example?** Two of the three letters are easy, so the honest answer is nearer to 2 than to 8.

### Brute force

Multiply exactly with whole numbers of any size. That is right, but the number grows with every letter, so 80,000 letters mean slow products of a million bits.

### Optimal

The logarithm of a product is the sum of the logarithms. Take minus the logarithm of each chance once. Find where each message starts from the running sum of the lengths, and sum each stretch. Divide by the length and apply the exponential. For all letters, divide the total by the number of letters.

## Writing The Solution

Read the input, call `guess_sizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Averaging the messages' own answers. A message of one letter then weighs as much as one of a thousand letters.

**Add logarithms, divide by letters, and undo the logarithm only at the end.**
