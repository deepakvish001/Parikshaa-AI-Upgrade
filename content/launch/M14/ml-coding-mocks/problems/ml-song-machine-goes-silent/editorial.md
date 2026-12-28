## Problem

**Repair a word chooser that may use only the likeliest words, so that it always returns a word with the right chance.**

```text
Input                         Output
2                             2 0.333333
4 0.6000 0.7000               1 1.000000
0.0000 0.0000 0.0000 0.0000
2 0.5000 0.9000
0.0000 900.0000
```

The sums 0.25, 0.5, 0.75 reach 0.6 at the third word, so three words are taken and each gets 1/3. The broken program keeps two words, their sum is 0.5, and 0.7 finds nothing.

## Understand The Problem

- `p` is a sum to reach, not a wall to stay under.
- `u` is spread over the taken words only, so their chances must add up to 1.
- The returned chance is the new one.

> **Note:** A sure machine fails most, because its first word alone goes past `p` and is thrown away with all the others.

## Coming Up With The Solution

### Example 1: three words

Chances 0.6, 0.3, 0.1 with `p` 0.8 and `u` 0.7. Sums 0.6 and 0.9: two words are taken. New chances 0.667 and 0.333. The running sum is 0.667, not above 0.7, then 1. The second word is chosen, with chance 0.333.

**Why this example?** The broken program keeps only the first word with 0.6, and since 0.7 is larger, it returns -1.

### Brute force

Search the likeliest word left each time. With 50,000 words nearly all of them taken, that is over a billion steps.

### Optimal

Sort once and take running sums. The first sum that reaches `p` marks the last word to keep. Divide the kept chances by their sum, build the running sum again and return the first word above `u`.

## Writing The Solution

Read the input, call `pick_word`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Curing the sign and not the illness: returning the first or the last word when none is found. The silence is gone, but the chances are still wrong.

**Keep the word that crosses the line, then make the chances add up to 1.**
