## Problem

**Count how many model calls remain when each call also checks tokens copied from earlier text.**

```text
Input         Output
1             1 2 3
6 3 2 3
5 1 2 7 5 1
2 7 9
```

The window `5 1` is found at the start and gives the draft `2 7 5`; two tokens are right and the call adds `9`, so one call writes all three.

## Understand The Problem

- Every call writes at least one token, so a bad draft never makes the run longer in calls.
- The longest window is tried first; the latest place decides only between places of that length.
- Drafted tokens are counted even when refused.

> **Note:** This works best when the answer quotes the prompt, as in edits and summaries.

## Coming Up With The Solution

### Example 1: a loop of two tokens

Text `1 2 1`, answer `2 1 2`, `most = 1`, `k = 2`. The last `1` stands at the start, followed by `2 1`. Both are accepted and the call writes `2`. One call, 2 accepted, 2 drafted.

**Why this example?** Here the draft runs up to the very end of the text, the place where slices often go wrong.

### Brute force

Walk back through the text in every call. With 20,000 calls and 40,000 tokens that is hundreds of millions of comparisons.

### Optimal

Keep one dictionary for each window length: the window is the key, the place after it the value. Overwriting keeps the latest place. When the text grows, add the windows that now have a token after them. A call then needs at most `most` lookups.

## Writing The Solution

Read the input, call `run_with_copies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((P + G) * most) and the extra space is O((P + G) * most).

Common mistake: Putting the last window into the dictionary before looking it up. It finds itself, and nothing follows it.

**Remember where each window led, and a guess costs almost nothing.**
