## Problem

**Count the tokens and the attention scores for a prompt and an answer, with notes and without.**

```text
Input   Output
2       5 12 15 31
3 3     4 4 10 10
4 1
```

For 3 and 3 the notes save the second and third reading of the prompt: 5 tokens in place of 12 and 15 scores in place of 31.

## Understand The Problem

- The first new token comes from the prefill, so only `G - 1` decode steps follow.
- With notes a token passes through the model once, but it still looks at all the tokens before it.
- Scores are pairs with `j <= i`, a triangle and not a square.

> **Note:** The prefill does many rows at once, a decode step only one. That is why reading is quick for each token and writing is slow.

## Coming Up With The Solution

### Example 1: a short question

P = 2, G = 3. The sizes are 2, 3, 4. With notes 4 tokens make 3 + 3 + 4 = 10 scores. Without notes 9 tokens make 3 + 6 + 10 = 19.

**Why this example?** The three sizes are few enough to draw as triangles.

### Brute force

Play all `G` steps and count row by row. With a million new tokens in each of 10,000 requests that never ends.

### Optimal

The last size is `P+G-1`. With notes the rows make one triangle of that size. Without notes add the triangles of sizes `P` to `P+G-1`: the sum of the first `n` triangles is `n(n+1)(n+2)/6`, so take away the part before `P`. Stay in whole numbers.

## Writing The Solution

Read the input, call `count_work`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Dividing with `/`. The result is a float, which keeps only 53 bits, and the last digits go wrong.

**Notes turn many triangles into one.**
