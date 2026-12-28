## Problem

**Find how many bits per message last year's book costs this year, and how many of them a fresh book would save.**

```text
Input   Output
2       1.750000000 0.250000000
3       1.207518750 0.207518750
2 1 1
2 4 2
3
1 1 0
3 1 0
```

The first message takes half of the traffic but has a 2-bit code, where 1 bit would do; that is 0.5 bits lost, and the second message wins 0.25 back.

## Understand The Problem

- This year's shares say how often you pay; last year's shares say how much.
- Each year is divided by its own sum, with all its messages in it.
- A missing code matters only for a message that is sent this year.

> **Note:** `old` is called cross-entropy. It is the loss most classifiers are trained with: $p$ is the truth and $q$ is what the model believes.

## Coming Up With The Solution

### Example 1: two messages that changed places

This year 1 and 3, last year 3 and 1. The shares are 1/4 and 3/4 now, and the old codes have 0.415 and 2 bits. The cost is 0.25 x 0.415 + 0.75 x 2 = 1.604. The best is 0.811, so 0.793 bits are wasted.

**Why this example?** The common message got the long code, which is the worst thing a book can do.

### Brute force

One loop over the messages with two logarithms each is already linear, 30,000 steps. The array form does the same work with fewer lines.

### Optimal

Make a mask of the messages sent this year. If one of those has 0 last year, the answer is infinite and you are done. Otherwise take $p$ and $q$ at the mask, build both arrays of code lengths, and weight both by $p$. The waste is the difference, and it is never below 0.

## Writing The Solution

Read the input, call `old_book_cost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Adding a tiny number inside the logarithm. It hides the missing code, and the answer then depends on the tiny number you happened to choose.

**The truth sets the weights, the book sets the lengths.**
