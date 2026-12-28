## Problem

**Grow sentences word by word, keep only the best few at each step, and choose among the finished ones with a score that is fair to long sentences.**

```text
Input               Output
1                   1 2 0
3 2 3 1.00          -0.583333
-3.00 -0.50 -1.00
-2.00 -1.50 -1.00
-0.25 -1.00 -2.00
```

"2 0" finishes first with score -0.625, but "1 2 0" finishes a step later with -1.75 / 3 = -0.583, which is higher.

## Understand The Problem

- Totals decide who stays; the score with the length only compares finished sentences.
- A finished sentence takes a place in its own step and none later.
- Totals never rise, so without the division short sentences would nearly always win.

> **Note:** This is not an exact search. The best sentence can be lost early when its first word looks weak.

## Coming Up With The Solution

### Example 1: words a and b and an end word

First words: a -1, b -1.25. After a the best word is b with -2; after b the end word costs only -0.25. Width 1 keeps a, then "a b" with -3; after two steps its score with alpha 1 is -1.5. Width 2 keeps both, and "b end" has -1.5 / 2 = -0.75.

**Why this example?** The same table gives a better sentence as soon as the weaker first word may live one step longer.

### Brute force

Copy whole sentences for each candidate. With 300 words, width 50 and 1200 steps that is 18 million candidates, each a list of up to 1200 words.

### Optimal

Keep the totals and last words of the live sentences as arrays. `total[:, None] + table[last]` holds all candidates, one row for each live sentence. A stable falling sort of the flat table gives rank and ties for free; to save time, `np.partition` first finds the lowest total that stays, and only candidates at least that good are sorted; the place divided by `V` gives parent and word. Within a step all lengths are equal, so only the first finished candidate can win. Store words and parents, and walk back at the end.

## Writing The Solution

Read the input, call `best_sentence`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(longest * width * V * log(width * V)) and the extra space is O(longest * width + width * V).

Common mistake: Storing the parent's place among the live sentences and looking it up among all kept ones. It goes wrong as soon as a finished sentence stood before it.

**Carry little, remember where each sentence came from, and read the words only once.**
