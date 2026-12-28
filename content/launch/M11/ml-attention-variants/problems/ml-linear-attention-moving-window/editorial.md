## Problem

**Give linear attention over only the last `w` tokens, quickly, and right even when tiny features follow huge ones.**

```text
Input         Output
1             5.000000
4 2 1 1 0 1   5.000000
1             30.000000
1             60.000000
1
5
1e9
1e-9
2e-9
1e-9
5
10
40
100
```

For token 2 the window holds the features 1e-9 and 2e-9, so the output is (10 + 80) / 3 = 30, although 1e9 came just before.

## Understand The Problem

- The query leaves the sum, so window sums of the features and of features times values are enough.
- All features are positive, so a sum without subtraction keeps nearly all its digits.
- `w` may be longer than the text; then every window starts at token 0.

> **Note:** The same two passes work for anything you can join but not take back, such as a maximum or a product of matrices.

## Coming Up With The Solution

### Example 1: seven tokens and a window of three

Say the features are 1 to 7. The blocks are (1, 2, 3), (4, 5, 6), (7). Sums from the block's start: 1, 3, 6, 4, 9, 15, 7. Sums to the block's end: 6, 5, 3, 15, 11, 6, 7. The window (3, 4, 5) is the end sum 3 plus the start sum 9: 12. The window (4, 5, 6) is one whole block: 15.

**Why this example?** It has a window across two blocks and one that is a block by itself.

### Brute force

Add up every window again. With 200,000 tokens and a window of 100,000 that is about 15 billion terms.

### Optimal

Running totals with a subtraction are fast, but after 1e9 a float cannot even see 1e-9, so the difference is noise. Cut the tokens into blocks of `w`. Take `cumsum` inside each block from the left and from the right. The window that ends at $t$ starts at $s = t - w + 1$. If $s$ is the first place of a block, the left sum at $t$ is the answer; otherwise add the right sum at $s$ to it. Multiply by $f_t$ and divide.

## Writing The Solution

Read the input, call `window_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · e) and the extra space is O(n · d · e).

Common mistake: Adding the new token and taking the old one away. The error of the huge token stays in the total for good.

**If you may not subtract, split each window at a fixed border and add two halves you already know.**
