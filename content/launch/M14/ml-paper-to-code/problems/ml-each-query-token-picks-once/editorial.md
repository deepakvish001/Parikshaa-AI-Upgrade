## Problem

**Score every document by the best match of each query token, and return the best few for every query.**

```text
Input             Output
1                 2
4 2 2 3 1 2 3 1   2 0 1
1                 1.40000000 1.00000000
0 1
0 2
3 4
1 0
0 0
0 0
1 2
2 3 1
1 1
1 3
```

The filler token gives document 0 another 0.8, so it wins with 1.4 although document 1 holds the asked word itself.

## Understand The Problem

- Places are counted in the full document, before punctuation goes away.
- Filler tokens are real query tokens here; at different places they have different vectors.
- A document without stored vectors is skipped, it does not score 0.

> **Note:** In the paper the filler tokens act as a soft query expansion: the model learns to put useful extra meaning there.

## Coming Up With The Solution

### Example 1: one query, two short documents

The query has two vectors. Document 0 gives the products 0.9, 0.2 for the first and 0.1, 0.4 for the second: 0.9 + 0.4 = 1.3. Document 1 has one vector with 0.7 and 0.7: 1.4 wins.

**Why this example?** One vector that fits both tokens can beat a perfect match for one of them.

### Brute force

Compare every query token with every stored vector in a loop. 40 queries, 32 tokens, 100,000 vectors and 16 numbers each make 2 billion steps.

### Optimal

Stack the stored vectors of all documents and remember where each document starts. One product of this table with the query's vectors gives all matches. `np.maximum.reduceat` takes the maximum of every document's block, and a sum over the query tokens gives the scores. Round them to 9 decimals only for sorting, since equal documents may differ in the last bit, and use a stable sort.

## Writing The Solution

Read the input, call `search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(queries · nq · tokens · d), in whole-matrix steps and the extra space is O(tokens · (d + nq)).

Common mistake: Dropping punctuation before encoding. The tokens after it move to other places and their vectors change.

**Keep all tokens, multiply once, and let each query token pick once per document.**
