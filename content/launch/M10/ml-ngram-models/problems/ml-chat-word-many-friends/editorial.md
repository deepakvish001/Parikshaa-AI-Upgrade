## Problem

**Fill a table of next-word probabilities whose fallback asks how many different words a word has followed.**

```text
Input                         Output
1                             0.51388889 0.50000000
3 3 6 5                       0.43055556 0.50000000
0.5000 1.0000 1.5000 0.5000   0.05555556 0.50000000
0 0 1 0 1 0                   0.80555556 0.50000000
0 1 1 0 1 0                   0.61111111 1.00000000
0 0
0 1
0 2
1 1
2 1
```

Word 0 came 3 times but after one word only, word 1 came 3 times after two words, so word 1 is the better guess for the unseen row 2.

## Understand The Problem

- Rows are earlier words and columns are later words; `H` and `V` can differ.
- The three discounts are chosen by the count of the cell itself.
- $\lambda_a$ is all that row $a$ pays, as a share of its pairs.

> **Note:** Unlike a fallback only for unseen pairs, here the seen words get a part of the base shares too.

## Coming Up With The Solution

### Example 1: gulab jamun

Word A came 6 times, always after `gulab`. Word B came 3 times, after three other words. All discounts are 0.5, $e = 0$ and $V = 2$. Friends: 1 and 3, so the base shares are 0.25 and 0.75. After `gulab`, $\lambda = 0.5/6$, about 0.083, and A gets 5.5/6 + 0.083 · 0.25 = 0.9375. After an unseen word A gets only 0.25.

**Why this example?** Plain counts would give A 6 of 9 after an unseen word. The friends turn that around, and `gulab` still expects A.

### Brute force

For each asked cell read all pairs again. With 100,000 pairs and 5,000 cells that is 500 million steps.

### Optimal

One count table is enough. Cells above 0, summed down each column, give the friends. A lookup array with 0 and the three discounts, read at the counts cut to 3, gives what each cell pays. Its row sums give $\lambda$. Set the empty rows and the case without pairs apart, before dividing.

## Writing The Solution

Read the input, call `friends_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M + H * V) and the extra space is O(H * V).

Common mistake: Using column sums of the counts as friends. The rows still add up to 1, so nothing looks broken.

**Count friends and not visits when you must guess after a stranger.**
