## Problem

**Repair an attention function that should make each head's queries and keys equally long.**

```text
Input                  Output
1                      1.238406 15.000000
1 2 2 2 1 0.010
2.00 5.00
3.00 4.00 0.00 0.00
3.00 4.00 1.00 0.00
-4.00 3.00 0.00 1.00
1.00 10.00
3.00 20.00
```

In head 0 the query and key 0 point the same way, so their score is the full scale, 2. In head 1 the query's part is zero, so both keys count the same.

## Understand The Problem

- A part of length 1 can give at most the score `g[h]`.
- A part shorter than `eps` is divided by `eps` and stays short.
- Values are never normalised.

> **Note:** Because the scores cannot pass the learned scale, training cannot blow them up by growing the queries. That is why the formula needs no root of `s`.

## Coming Up With The Solution

### Example 1: one head, two keys

Query (6, 8) has length 10 and becomes (0.6, 0.8). Key (0, 2) becomes (0, 1), score 0.8. Key (5, 0) becomes (1, 0), score 0.6. With scale 10 the scores are 8 and 6, the weights 0.8808 and 0.1192.

**Why this example?** The raw products are 16 and 30, so without the lengths the other key would win.

### Brute force

Print shapes and lengths by hand for each case. Plain loops give the right answer too, but 400 queries, 400 keys and 8 heads make 1.28 million scores.

### Optimal

There are two faults. The starter divides a whole row by its length before the cut, so each head's part is shorter than 1 and its scores never reach the scale. And it divides by the length even when that is 0. Cut into heads first, then take the length along the last axis, and divide by the larger of the length and `eps`.

## Writing The Solution

Read the input, call `even_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m * H * (s + p)) and the extra space is O(n * m * H).

Common mistake: Adding a small number to stop the `nan` and leaving the rest. The first complaint is still there, only silent.

**Normalise what the dot product sees, and that is one head's part.**
