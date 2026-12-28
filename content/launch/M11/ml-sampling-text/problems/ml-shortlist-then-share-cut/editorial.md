## Problem

**Cut a list of words twice, first by count and then by share, and draw from what is left with given numbers.**

```text
Input                 Output
1                     2
4 3 0.6 2             3 2
0.00 0.69 1.10 1.39   0.571996 0.428004
0.5 0.9
```

The three best words have chances 0.445, 0.333 and 0.221. The first two together pass 0.6, so they are kept, and 0.5 and 0.9 draw the words 3 and 2.

## Understand The Problem

- The first cut looks at places in the order, the second at the share of the chance.
- The word that reaches `p` is kept, so at least one word always stays.
- A draw with `u` equal to 0 gives the best word.

> **Note:** The fixed count stops a long tail of strange words; the share cut gets shorter by itself when the computer is sure.

## Coming Up With The Solution

### Example 1: four words and one draw

Scores 2, 1, 0, -1 with `k` 3 and `p` 0.9. The shortlist has chances 0.665, 0.245 and 0.090. The totals are 0.665 and 0.910, so two words are kept. For `u` 0.8 we compare with 0.8 times 0.910, which is 0.728: the second word is drawn, and its final chance is 0.245 / 0.910 = 0.269.

**Why this example?** On all four words the totals are 0.644, 0.881 and 0.968, so measuring the share there would wrongly keep three words.

### Brute force

Walk along the kept words again for each draw. With 40,000 kept words and 20,000 draws that is up to 800 million steps.

### Optimal

Sort by falling score with a stable sort, so equal scores stay in id order. Take the best score away before `exp`; the chances do not change and nothing overflows. The running totals never fall, so a binary search finds the first total that is at least `p`. A second one finds, for all draws at once, the first total greater than `u` times the last kept total.

## Writing The Solution

Read the input, call `draw_from_shortlist`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + d log n) and the extra space is O(n + d).

Common mistake: Keeping only words whose total is still under `p`. The crossing word is then lost, and when the best word alone passes `p`, nothing is left.

**One order and one array of running totals serve both cuts and every draw.**
