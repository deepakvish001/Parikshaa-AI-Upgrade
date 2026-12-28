## Problem

**For each moment, fold as few old messages as possible so that the prompt fits the budget and no tool result loses its call.**

```text
Input               Output
1                   1 0 50
6 3 100 5 10        2 8 98
20 30 10 60 20 10   4 15 65
-1 -1 -1 2 -1 -1
2 4 6
```

At moment 6 the cut 2 is too long and the cut 3 splits a call from its result, so the cut is 4 and the prompt has 65 tokens.

## Understand The Problem

- The cut is the number of the first message that stays whole.
- The summary uses tokens of the same budget.
- With nothing folded there is no summary, not even its head.

> **Note:** Models refuse a chat where a tool result has no call before it, so this rule is not only about good manners.

## Coming Up With The Solution

### Example 1: a short chat

Tokens 5 (system), 8, 12 and 6, budget 24, head 1, shrink 4. The whole chat has 31. The cut 2 folds 8 tokens into 1 + 2 = 3: 5 + 3 + 18 = 26, still too long. The cut 3 folds 20 into 1 + 5 = 6: 5 + 6 + 6 = 17. The answer is 3.

**Why this example?** Folding 8 tokens frees only 5 of them, because the summary needs room too.

### Brute force

For each moment and each cut, add up the prompt again. With 20,000 moments and 20,000 cuts that is 400 million prompts, each with a loop of its own.

### Optimal

A call at `a` with its result at `b` forbids the cuts from `a + 1` to `b`; add 1 and take 1 away at the two ends, and a running sum marks them all. With running totals, the prompt is a part for the moment plus a part for the cut. A folded message adds at most its own size to the summary, so the cut part never grows to the right, and `np.searchsorted` finds the first cut that fits for all moments at once. The cut 1 has no summary and is tested alone.

## Writing The Solution

Read the input, call `remember`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Choosing the cut as if the summary were free. The prompt then goes over the budget by the size of the summary.

**Old words may be folded, but a result and its call travel together.**
