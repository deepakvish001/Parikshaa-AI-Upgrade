## Problem

**Count unordered rooted trees with n atoms of c elements, with at most k equal branches at each atom.**

```text
Input   Output
5 1 2   7
```

Two of the 9 shapes with 5 atoms have three or more equal single atoms at one place, so 7 are left.

## Understand The Problem

- The limit holds at every atom, not only at the head.
- `k` may be larger than `n`; then nothing is refused.
- `c` can be far above the modulus.

> **Note:** Equal means the same elements and the same shape, all the way down.

## Coming Up With The Solution

### Example 1: n = 3, c = 1, k = 1

There is 1 molecule with one atom and 1 with two. Below the head of three atoms we need 2 atoms: one branch of two atoms works, two equal single atoms do not. The answer is 1.

**Why this example?** The refused pair of equal atoms shows the job of the limit.

### Brute force

List all molecules by size and all sets of them as branches. Their number grows exponentially.

### Optimal

Let t_d count molecules with d atoms, and f_i the sets of branches with i atoms. Each sort of size d gives the factor (1 - x^((k+1)d)) / (1 - x^d). The logarithm turns the product into i · f_i = sum of s_j · f_(i-j), where t_d adds d · t_d to s at multiples of d and subtracts (k+1) · d · t_d at multiples of (k+1)d. This fill costs n log n in total. The loop is closed by t_(i+1) = c · f_i. So s and f appear together, and an online convolution must send both products: new f with old s, and new s with old f.

## Writing The Solution

Read the input, call `countMolecules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:branch-molecule-copy-limit-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: reusing the online convolution for a known factor. Here half of the products would be missing.

**When a series defines itself, solve it from left to right and send products forward in halves.**
