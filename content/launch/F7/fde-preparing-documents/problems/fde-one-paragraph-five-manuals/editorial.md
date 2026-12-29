## Problem

**Bring the parts that say the same together, without mixing up numbers and without losing a pump.**

```text
Input
1
{"parts": [{"id": "a1", "model": "TR-20", "text": "Drain the pump and store it in a dry room."}, {"id": "b1", "model": "TR-40", "text": "Drain the pump and store it in a dry shed."}, {"id": "b2", "model": "TR-40", "text": "Close the valve before you open the cover."}], "share": 70}

Output
[{"also": ["b1"], "id": "a1", "models": ["TR-20", "TR-40"]}, {"also": [], "id": "b2", "models": ["TR-40"]}]
```

The two paragraphs about storing share 7 of 9 runs. The third shares none with them.

## Understand The Problem

- A run of three words keeps the order, a set of single words does not.
- Numbers are a hard rule beside the soft one: a torque is right or wrong, not alike.
- `models` lets a search with the filter "TR-40" still find the part.

> **Note:** With many thousands of parts nobody compares all pairs. One then uses short fingerprints of the runs (MinHash) to find candidates, and this test only for them.

## Coming Up With The Solution

### Example 1: share 60, and three texts that each change a little from the one before

The first is kept. The second shares 70 percent with it and joins. The third shares 70 percent with the second, but only 45 with the first, so it is kept.

**Why this example?** If it joined because of the second, the index would hold a text for it that it hardly resembles.

### Brute force

Clean and compare all words again for every pair. It is correct, and it does the same work many times.

### Optimal

For each part work out its numbers and its set of runs once. Go over the kept parts and join the first that has the same numbers and enough shared runs. The test without division is `100 * both >= share * all`.

## Writing The Solution

Read the input, call `merge_alike`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p * k * w) for p parts of w words and k kept ones and the extra space is O(k * w).

Common mistake: Trusting the likeness alone. In a paragraph of 60 words a changed torque touches 3 runs, and 90 percent stay the same.

**Alike is a question of words, equal is a question of numbers, and both must hold.**
