## Problem

**Measure the average surprise of a model per word over a whole text, in bits, and as a perplexity.**

```text
Input           Output
1               1.200000 2.297397
2 2
0.1 0.5 0.4
0.25 0.25 0.5
0.5 0.25 0.25
2 0 1
1 1
```

Five probabilities are used, three in the first message and two in the second. Their bits add up to 6, and 6 / 5 = 1.2. The mean of the two messages would be 1.25, which is wrong.

## Understand The Problem

- The end of a message is a guess the model makes, so it counts.
- The start is given to the model, so it is no guess.
- Perplexity 8 means: as unsure as a fair choice among 8 words.

> **Note:** The starter has three faults: no end mark, a product, and a mean of messages.

## Coming Up With The Solution

### Example 1: two messages

Message A uses 0.5, 0.25, 0.5 and message B uses 0.125. The bits are 1, 2, 1 and 3, together 7. There are 4 probabilities, so $H = 1.75$ and the perplexity is about 3.36.

**Why this example?** The messages have different lengths, so the wrong mean, about 2.17, shows itself.

### Brute force

Walk through every message and add one log at a time. This is right already; a loop is only slow in Python.

### Optimal

Put the start id before each message and the end id after each message. The two arrays give row and column of every used probability, so one lookup takes them all. If one of them is 0, answer infinity. Otherwise add the logs and divide by the number of them.

## Writing The Solution

Read the input, call `chat_surprise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words + n) and the extra space is O(words + n).

Common mistake: Multiplying first. About 330 factors of 0.1 make a float 0, and the result is `inf` for a good model.

**Add logs over the whole text and divide once.**
