## Problem

**For every start with at least `k` cards left, find the largest tag, and add all of them.**

```text
Input   Output
5 2     192
35142
```

The best tags from the four starts are 54, 54, 42 and 42, so the sum is 192.

## Understand The Problem

- Cards are read from left to right and cannot be reordered.
- A tag has exactly `k` cards.
- The sum uses the numbers modulo 1000000007, but the largest tag is chosen by true value.

> **Note:** You cannot compare tags by their remainders. The method must choose digits, never compare numbers.

## Coming Up With The Solution

### Example 1: a card that joins in front

Take the best two-card tag `42` of a suffix. A card `5` arrives in front. Since 5 is at least 4, put it first to get `542`. The leading non-increasing run is `542`, so its last digit 2 leaves and the tag is `54`.

**Why this example?** It shows one insertion and one removal per step.

### Brute force

Run a greedy for every start. With `n = 200000` and `k = 100000` this is about 10 billion steps.

### Optimal

The best tag from `i` either skips card `i`, so it is the old tag, or starts with card `i` followed by the best `k−1` digits of the old suffix. Those are the old tag with one digit deleted: the first digit smaller than its next one, or the last digit. So card `i` joins exactly when it is at least the old first digit. The deleted digit ends the leading non-increasing run. Keep that run in a queue. The rest of the tag is always a plain suffix of `s`, so its value is precomputed. Add digits to the run while they fit.

## Writing The Solution

Read the input, call `sumBestTags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-evidence-tag-from-ever-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining only when the card is strictly larger.

**Neighbouring suffix answers often differ by one insertion and one deletion.**
