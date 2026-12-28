## Problem

**Find the tags of a line whose words, steps, start and end add up to the largest total.**

```text
Input        Output
1            4.000000
3 2          0 0 1
0.00 0.50
0.00 0.00
0.00 2.00
-1.00 1.00
1.00 0.00
1.00 0.00
1.00 0.00
```

Two roads reach 4: `0 0 1` and `0 1 1`. Both end in tag 1, and before it 0 is smaller than 1, so `0 0 1` is printed.

## Understand The Problem

- Scores are logs, so nothing is multiplied.
- `move[a, b]` is read from row `a` to column `b`.
- With one word, `move` plays no part.

> **Note:** The best road is not the road of the best single tags. It may give a word its second choice so that the neighbours fit.

## Coming Up With The Solution

### Example 1: two words

Two tags. Word 0 has scores 2 and 1, word 1 has 0 and 0. Steps: 0 to 0 is -3, 0 to 1 is -3, 1 to 0 is 0, 1 to 1 is 1. Tag 0 leads after word 0, but the best totals of word 1 are 1 (from 1) and 2 (from 1). The road is 1 1.

**Why this example?** The leader after the first word is not on the best road.

### Brute force

All roads number K to the power n. Ten tags and ten words already give ten billion.

### Optimal

Two roads that stop on the same tag at the same word have the same future, so only the better one is worth keeping. That leaves K totals a word. Each new total tries K tags before it, and the first largest one is also the smallest tag, which is the tie rule. Stored origins give the road from the end to the start.

## Writing The Solution

Read the input, call `best_road`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · K^2) and the extra space is O(n · K).

Common mistake: Building the road forwards from the leader of each word. The leaders need not be joined by one road.

**Same place, same future: keep only the best past.**
