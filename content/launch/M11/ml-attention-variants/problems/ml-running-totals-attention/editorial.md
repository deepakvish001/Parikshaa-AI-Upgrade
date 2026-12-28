## Problem

**Give every token the weighted mean of the values up to it, where a weight is the dot product of two positive vectors.**

```text
Input   Output
1       10.000000
3 1 1   20.000000
0       48.571429
1
2
1
0
3
10
40
70
1 1 1
```

The keys 1, 0 and 3 turn into 2, 1 and 4, and the running weighted means are 10, 20 and 48.571429.

## Understand The Problem

- The map works on each number alone, and at 0 both of its pieces give 1.
- A padding token adds nothing for anyone, but it still gets an output.
- The denominator is 0 only when nobody is heard, however tiny it is otherwise.

> **Note:** The same two totals are all a model must keep to write the next word, so its store does not grow with the text.

## Coming Up With The Solution

### Example 1: one query over finished totals

Say the query features are 1 and 3. The key features so far add up to 2 and 5, and key features times values add up to 10 and 40. Above we get 1 · 10 + 3 · 40 = 130, below 1 · 2 + 3 · 5 = 17. The output is 130 / 17 = 7.647059.

**Why this example?** It uses no single key at all, which shows that the totals are enough.

### Brute force

Score every token against all tokens before it. For 20,000 tokens these are about 200 million scores, and the full table takes 3.2 GB.

### Optimal

In the sum over $s$ the factor $\phi(q_t)$ is the same in every term, so it can go in front. Inside stay the sum of $\phi(k_s)$, `d` numbers, and the sum of $\phi(k_s)$ times $v_s$, `d` by `m` numbers. Multiply the features by `heard`, run `cumsum` over the tokens for both, and combine row `t` of each with $\phi(q_t)$. Where the count of heard tokens is still 0, return zeros.

## Writing The Solution

Read the input, call `totals_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · m) and the extra space is O(n · d · m).

Common mistake: Adding a small number below the line. Two features of $e^{-20}$ multiply to about $4 \cdot 10^{-18}$, so even 0.000001 wipes the answer out.

**If the score splits into a query part and a key part, sum the key part once and reuse it.**
