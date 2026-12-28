## Problem

**Find the sum of the diagonal of a five-part product, and its slope for every entry of `X`, without ever holding the product.**

```text
Input        Output
1            -4.000000000
2 1 2        16.000000000 -8.000000000
1.00
2.00
1.00 3.00
1.00 0.00
2.00 -1.00
4.00 -1.00
```

The grid has the diagonal -8 and 4, which adds to -4; the slopes 16 and -8 say which way each entry of `X` moves it.

## Understand The Problem

- The answer needs only the diagonal: `m` numbers out of `m` times `m`.
- `X` appears twice, so each slope has two parts.
- The derivative has the shape of `X`, which is a good check on every product.

> **Note:** Moving a matrix round the circle is allowed, but swapping two neighbours is not: $\text{tr}(ABC) = \text{tr}(CAB)$, while $\text{tr}(ACB)$ is a different number.

## Coming Up With The Solution

### Example 1: a row times a column

Let P = (1, 2) be a row and Q = (3, 4) a column. PQ is one number, 11. QP is the grid (3, 6) over (4, 8), with the diagonal 3 + 8 = 11.

**Why this example?** Both ways add the same products 1·3 and 2·4, yet one way needs one cell and the other needs four.

### Brute force

Compute each diagonal entry from the definition, and do it again for every moved entry of `X`. For 60 by 60 entries that repeats the whole work 7200 times.

### Optimal

Bring `C` to the front and compute S = CA, which is small. The trace of $S X B X^\top$ is the sum of $S X B$ times `X`, entry by entry. For the slope, let only the last `X` move: the table is $S X B$. Let only the first one move: transposing the trace gives $S^\top X B^\top$. Add both.

## Writing The Solution

Read the input, call `trace_and_slope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n^2 + n^2 p + n p^2) and the extra space is O(n^2 + n p).

Common mistake: Writing 2SXB. That needs both S and B to be symmetric, and nobody promised that here.

**Turn the circle until the small product comes first, and give every `X` its own term.**
