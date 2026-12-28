## Problem

**Choose the set of tags whose expected F score, over all outcomes of independent tags, is the largest.**

```text
Input           Output
2               0.533333333
2 1             1 1
0.5000 0.4000   0.720000000
2 1             0 0
0.2000 0.1000
```

Two right tags of two sent score 1, one right of two sent scores 2/3. Weighted by 0.2 and 0.5 this gives 0.5333, more than any single tag or none.

## Understand The Problem

- The score is worked out for each song and then averaged, so it is the mean of a ratio.
- Tags that are not sent still matter: they add to $Y$.
- With beta above 1 missed tags cost more, and the best set grows.

> **Note:** There is no fixed line such as 0.5. Whether a tag of 0.4 belongs in the set depends on all the other chances.

## Coming Up With The Solution

### Example 1: one strong tag and a weak one

Chances 0.9 and 0.3, beta 1. Sending only the first: 1 when it is right alone (0.63), 2/3 when both are right (0.27): 0.81. Sending both: 1 for both (0.27), 2/3 for exactly one (0.66): 0.71. So one tag is sent. With 0.6 in place of 0.3, both win.

**Why this example?** The sums can be done by hand and the same tag list gives two answers.

### Brute force

Test all 2^n sets against all 2^n outcomes. Ten tags already need a million pairs.

### Optimal

Take a set of size `k` and swap a sent tag for a likelier one outside. The score changes only in outcomes where exactly one of the two is right; there $Y$ stays the same and the sent one brings a hit, so the likelier tag is better. Hence only the top `k` tags count. For them, the right ones inside and outside are independent counts; build both tables tag by tag and sum $T / (\beta^2 Y + k)$ over all pairs.

## Writing The Solution

Read the input, call `choose_tags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) simple array steps and the extra space is O(n^2).

Common mistake: Putting mean counts into the formula. It looks close, but near a tie it picks the wrong size.

**When the score is a ratio, average the ratio, and let an exchange argument shrink the search first.**
