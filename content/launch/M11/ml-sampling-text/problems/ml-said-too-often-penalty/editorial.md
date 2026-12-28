## Problem

**Repair a program that should lower the score of every word already said.**

```text
Input                       Output
1                           -0.250000 -2.750000 2.000000 -4.000000
4 2.00 0.50 0.25
3.000 -1.000 2.000 -4.000
4 0 1 0 0
```

Word 0 has 3 and was said three times. It is divided by 2 once, pays 0.5 three times and 0.25 once: 1.5 - 1.5 - 0.25 = -0.25.

## Understand The Problem

- `push` and `once` do not care how often a word was said; only `often` does.
- Which way `push` works depends on the sign of the score at the start.
- A word that was never said must not pay `once`.

> **Note:** The broken program is right when all said words are different and positive. That is why a quick test did not show the fault.

## Coming Up With The Solution

### Example 1: one word below zero

Score -2, `push` 2, `often` 0.5, `once` 0, said twice. The rule gives -2 · 2 = -4, then -4 - 1 = -5. The broken program goes -2 / 2 = -1, then -1.5, then -1.5 / 2 = -0.75, then -1.25. The score went up from -2 to -1.25.

**Why this example?** One word shows both faults: the wrong direction and the push used twice.

### Brute force

Count every word by walking through the whole list of said words. With 40,000 words and 100,000 said that is 4 billion steps.

### Optimal

The loop over `said` is the wrong loop: it visits a word once for each repeat. Count first with `np.bincount`, giving it `minlength` so that words never said get a 0. Then change all words at once: divide where the score is positive, multiply elsewhere, subtract `often` times the count and `once`. Take the result only where the count is above 0.

## Writing The Solution

Read the input, call `calm_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: Repairing only the sign. Then short tests pass, but a word said five times is still pushed five times.

**Count first, then apply each penalty exactly as many times as its rule says.**
