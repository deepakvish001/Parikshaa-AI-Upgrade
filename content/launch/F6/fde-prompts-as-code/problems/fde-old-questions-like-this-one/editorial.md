## Problem

**Choose up to `k` old questions that are like the guest's and unlike each other.**

```text
Input
1
{"question": "Is the lift big for a wheelchair?", "library": [{"id": 1, "day": 5, "kind": "access", "text": "Is a wheelchair in the hall?"}, {"id": 2, "day": 3, "kind": "food", "text": "Do you do live sweets?"}, {"id": 3, "day": 9, "kind": "access", "text": "Is the lift big?"}, {"id": 4, "day": 2, "kind": "access", "text": "Big hall, is it there for the band, the dj and 40 cars?"}], "k": 2, "per_kind": 5}

Output
[1, 3]
```

Number 3 has two of three words, number 1 one of four, and the long number 4 one of ten.

## Understand The Problem

- The likeness divides by all words of both texts, so length costs something.
- A repeat is measured by the set of words, not by the text.
- Skipped questions use up neither a place nor their kind.

> **Note:** Later you may measure likeness with embeddings. The walk with its three questions stays the same.

## Coming Up With The Solution

### Example 1: a refund in three voices

Three guests asked for the refund in the same words, and one asked for the GST. With `k` as 2, cutting the sorted list first gives two refunds, and after the cleaning one example is left. The walk takes the newest refund, skips the two others and reaches the GST.

**Why this example?** It shows why repeats must be skipped on the way and not after the cut.

### Brute force

Look over the whole library for each place and pull out the best one that is still allowed. For ten places and 300 questions this is fine, but it works out the same likeness again and again.

### Optimal

Work out words and likeness once for each old question. Sort by likeness downwards, then day downwards, then id. Walk down with a list of the taken sets and a count for each kind until `k` are taken. Return them turned round.

## Writing The Solution

Read the input, call `pick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Ranking by the number of shared words. The longest old mail then wins against every guest, whatever they ask.

**Good examples are near to the question and far from each other.**
