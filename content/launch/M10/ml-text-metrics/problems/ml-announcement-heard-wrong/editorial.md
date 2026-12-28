## Problem

**Give one word error rate and one character error rate for a whole set of heard sentences.**

```text
Input                Output
1                    0.500000 0.240000
2
train five is late
train nine late
on time
on tie
```

The two sentences have 2 and 1 word errors over 4 and 2 words, so WER is 3/6. In characters they have 5 and 1 errors over 18 and 7, so CER is 6/25.

## Understand The Problem

- Errors are added over the set, and so are the reference lengths; there is one division.
- The length below the line is always that of the reference, never of the heard sentence.
- For CER the space between words counts as a character.

> **Note:** A rate can pass 1, because a phone can write many words that nobody said.

## Coming Up With The Solution

### Example 1: a chai seller's call

Reference `hot tea here`, heard `hot tea is here now`. Keep `hot` and `tea`, add `is`, keep `here`, add `now`: 2 errors over 3 words, 0.667.

**Why this example?** The word `here` moves one place, so comparing place by place would find 3 errors and not 2.

### Brute force

Follow the definition: at each pair of places try all three steps. Without a memory of the pairs already seen this grows like 3 to the power of the length.

### Optimal

Let the cell (i, j) be the distance of the first i and the first j items. It is the smallest of the cell above plus 1, the left cell plus 1, and the diagonal cell plus 0 or 1. Each cell is worked out once, and only the last row is needed. The same function serves words and characters.

## Writing The Solution

Read the input, call `error_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · L^2) and the extra space is O(L).

Common mistake: Taking the mean of the single rates. One wrong word in a one-word sentence then weighs as much as ten wrong words in a sentence of ten.

**Add all errors, add all reference lengths, and divide only once.**
