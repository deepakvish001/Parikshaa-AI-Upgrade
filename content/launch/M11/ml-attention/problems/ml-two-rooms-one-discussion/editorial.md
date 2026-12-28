## Problem

**For every listener row, mix the values of the real speaker rows with softmax weights, where the speakers may be a second sequence or the listeners themselves.**

```text
Input            Output
1                15.000000
1 2 1 3 2 1 1    12.500023
2
0.0000
1.0986
1.0000 10.0000
0.0000 20.0000
9.0000 99.0000
1.0000
1.0000
0.0000
0.0000
1.0000
```

The third speaker is blank, so its loud value 99 never counts. A query of 0 likes the other two equally, which gives 15; the second query prefers the first speaker three to one, which gives about 12.5.

## Understand The Problem

- `n` and `m` differ, and so do `d` and `e`: only the key size `k` is shared.
- `lengths` counts speaker rows, one number for each call.
- With `None` the same rows are used for queries, keys and values.

> **Note:** In a translator the listeners are the words being written and the speakers are the words of the source sentence.

## Coming Up With The Solution

### Example 1: one listener, two speakers

Query 2, keys 1 and 0, k = 1, values 5 and 9. The scores are 2 and 0. The weights are 0.8808 and 0.1192. The output is 0.8808 · 5 + 0.1192 · 9 = 5.4768.

**Why this example?** It shows that the output always stays between the smallest and the largest value.

### Brute force

Loop over calls, listeners and speakers. With 1500 listeners and 1400 speakers that is two million pairs with 14 products each, too slow in plain Python.

### Optimal

Set the source once: the speakers, or the listeners when there are none. Three matrix products give Q, K and V, one more gives all scores with shape (b, n, m). Divide by the root of k. Compare the column numbers with the lengths, put minus infinity in the blank columns, take softmax along the last axis and multiply by V.

## Writing The Solution

Read the input, call `listen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b n m (k + v)) and the extra space is O(b n m).

Common mistake: Setting blank scores to 0. Softmax turns a 0 into a real weight; only minus infinity becomes 0.

**Listeners make the rows, speakers make the columns, and the blanks are columns.**
