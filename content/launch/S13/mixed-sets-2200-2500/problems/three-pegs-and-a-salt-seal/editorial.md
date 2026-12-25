## Problem

**Count the groups of three traders whose xor distances form a triangle that is not flat.**

```text
Input       Output
5           2
1 2 3 4 4
```

Three different numbers can be picked in 7 ways, with the two 4s counted apart. The groups 1, 2, 3, then 1, 3, 4 and 2, 3, 4 are flat, 5 in all. The two groups 1, 2, 4 are left.

## Understand The Problem

- The ropes are p, q and p xor q.
- Equal seals give a rope of length 0 and never a tent.
- Traders are counted, not numbers.

> **Note:** One rope is never longer than the other two together. The only danger is equality.

## Coming Up With The Solution

### Example 1: a free bit

Take a = 1 and c = 2, in bits 01 and 10. They differ in both bits, so b can be anything in two bits: 0, 1, 2, 3. Without a and c themselves, 0 and 3 remain. So 1, 2, 0 and 1, 2, 3 are flat.

**Why this example?** It shows that the middle number can be smaller or larger than both others.

### Brute force

All groups of three are more than 10^14 for 100000 traders. Even the 4096 different numbers give 11 billion groups.

### Optimal

p + q = (p xor q) + 2 · (p and q). So p + q is strictly larger exactly when p and q share a bit. With p = a^b and q = b^c that is a bit in which b is alone. So every trader must be alone in some bit. If b never is, b has all common bits of a and c. Two traders cannot both fail unless they are equal. So subtract, for every pair a, c, the b in this box. Write the box in base 3, digit = bit of a + bit of c. A table of all boxes is filled digit by digit: value at 1 = value at 0 + value at 2.

## Writing The Solution

Read the input, call `ropeTriples`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-pegs-and-a-salt-seal-run]]

The time complexity is O(n + 12 · 3^12 + V^2), V = 4096 and the extra space is O(3^12).

Common mistake: forgetting that the box also holds a and c themselves, with all their equal seals.

**An inequality between xor and sum is a question about shared bits.**
