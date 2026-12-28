## Problem

**Run several small attentions, each on its own share of the columns, lay their results side by side and mix them with one last matrix.**

```text
Input            Output
1                17.000000 2.000000
1 2 2 2          13.192029 2.000000
1.0000 0.0000    0.880797 0.119203
0.0000 1.0000    0.500000 0.500000
0.0000 0.0000
2.0000 0.0000
1.0000 0.0000
0.0000 3.0000
10.0000 1.0000
20.0000 3.0000
1.0000 0.0000
1.0000 1.0000
```

Head 0 reads only column 0 and head 1 only column 1. For word 1 both heads have equal scores, so they give 15 and 2, and the last matrix makes 17 and 2.

## Understand The Problem

- A head owns neighbouring columns, so the numbers of one word stay in order.
- The scale uses the size of one head, `s`, because each score adds up only `s` products.
- The weights come out with the head axis first, then the discussion.

> **Note:** More heads do not mean more products: the cost of the scores is the same for 1 head and for 8, since each head is smaller.

## Coming Up With The Solution

### Example 1: one row of four numbers

The row 5, 6, 7, 8 with 2 heads becomes the pieces (5, 6) and (7, 8). Head 0 of three words then holds the first piece of each word. After attention, a word's two pieces stand side by side again.

**Why this example?** It shows that cutting never mixes two words.

### Brute force

Cut out the columns of each head and loop over listeners and words. With 1200 words and 24 numbers that is about 35 million products for the scores and as many for the values, too slow in plain Python.

### Optimal

Reshape to (b, n, heads, s) and transpose to (heads, b, n, s). A matrix product works on the last two axes, so one line gives all score tables. Take softmax along the last axis, multiply by V, transpose to (b, n, heads, s), reshape to (b, n, d) and multiply by WO.

## Writing The Solution

Read the input, call `many_ears`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b n^2 d) and the extra space is O(b n^2 heads).

Common mistake: Reshaping straight to (heads, b, n, s). The shape is right and nothing crashes, but a head then holds whole words and not pieces of every word.

**Reshape cuts, transpose moves, and joining does the same two steps backwards.**
