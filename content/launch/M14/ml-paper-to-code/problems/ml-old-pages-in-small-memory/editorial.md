## Problem

**Run attention over a long text in segments, with a fixed memory that is read before it is written.**

```text
Input       Output
1           2.00000000 0.00000000 8.00000000
1 3 1 1 1   4.00000000
0           1.00000000
0 0 2       2.00000000
1 0 2       3.00000000
0 1 5
```

The second token brings nothing new, so its write has size 0. The third key gets the answer 1, the value is 5, and with the feature 2 the write has size 8.

## Understand The Problem

- Queries read for the output, keys read for the write; both use the memory from before the segment.
- The gate is one number per head and counts in the first segment too.
- The last vector z does not depend on the values at all.

> **Note:** Telling the memory the same thing twice does not make it surer. The second write adds nothing to M, but z still grows, so the answer shrinks: in the sample it falls from 2 to 1.

## Coming Up With The Solution

### Example 1: one number per key and value, segments of one token

The keys are 0 and 0, the values 4 and 6. The first write puts 1 · 4 into M and 1 into z. The second key gets 4 / 1 = 4, so only 6 - 4 = 2 is added: M = 6 and z = 2. The next key 0 would now get 3.

**Why this example?** It shows a real cost of the rule. The norm grows by a full step while the matrix gets only the difference, so an old answer is pulled down.

### Brute force

Follow the formulas token by token with an old and a new copy of the memory. It is slow in Python but shows clearly which copy is used where.

### Optimal

For each segment take four steps in a fixed order. Read with the queries, build the masked softmax and mix, read with the keys, then add the product of the turned key features and the leftover values. The recall returns 0 while z is all 0, which only happens before the first write, since features are positive.

## Writing The Solution

Read the input, call `infini`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H · n · (L · d + d · m)) and the extra space is O(H · d · m + L^2).

Common mistake: Writing first. A query then finds its own segment, and even tokens that come after it, in the memory.

**Read, mix, compare, write: the memory changes only in the last step.**
