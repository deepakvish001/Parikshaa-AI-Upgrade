## Problem

**Give the last token's output for every query head when blocks of heads share keys and values, and count what is kept.**

```text
Input       Output
1           2
2 1 2 1 1   0.500000
0 1         0.731059
1
1
0
1
```

Two query heads read one notebook. They ask different questions, 0 and 1, so the same values 0 and 1 give 0.5 and 0.731059.

## Understand The Problem

- `kept` is `2 * G * h`; the number of query heads does not enter.
- Neighbouring heads share, in blocks of `H / G`.
- The root holds `h`, the length of one head's query.

> **Note:** `G = 1` is called multi-query, `G = H` is the usual attention, and most large models today sit in between.

## Coming Up With The Solution

### Example 1: shapes

H = 6, G = 2, h = 4, n = 10. Queries (2, 3, 4), keys turned to (2, 4, 10): scores (2, 3, 10). With values (2, 10, 4) the output is (2, 3, 4), read as (6, 4).

**Why this example?** All the numbers differ, so a wrong axis shows at once.

### Brute force

For each head walk over all tokens and follow the formula. With 20,000 tokens and 16 heads of 4 numbers these are millions of Python steps.

### Optimal

Work out keys and values for all tokens, and the query for the last one. Reshape to `(n, G, h)` and move the head axis to the front. Group the queries as `(G, H/G, h)`. One batched product gives the scores; take away the largest, normalise, and multiply by the values.

## Writing The Solution

Read the input, call `last_token_heads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d G h + n H h) and the extra space is O(n (G h + H)).

Common mistake: Reshaping `(n, G*h)` straight to `(G, n, h)`. The shape looks right, but rows of different tokens and heads are mixed.

**Heads ask, notebooks are shared, and only notebooks cost memory.**
