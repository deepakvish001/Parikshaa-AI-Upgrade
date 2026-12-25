## Problem

**Add the length of the common start over all ordered pairs of arrangements of the blocks.**

```text
Input   Output
2       4
1 1
```

With one A and one B there are two messages. Only the two equal pairs share anything, 2 letters each.

## Understand The Problem

- A message uses every block, so all messages have length `n`.
- The pair is ordered, and both clerks may set the same message.
- The opening stops at the first difference.

> **Note:** The number of messages is far too large to list.

## Coming Up With The Solution

### Example 1: two blocks of one kind and one of another

Take A, A, B. The messages are AAB, ABA, BAA. For length 1 the pairs that agree are 2 × 2 for A and 1 for B, so 5. For length 2 and 3 only equal pairs agree, 3 each. The sum is 11.

**Why this example?** The prefixes have different numbers of endings, so the squares matter.

### Brute force

Write out the messages and compare them. With 3000 different blocks there are 3000! of them.

### Optimal

The opening of a pair equals the number of lengths L at which the two still agree. So add, for every L, the pairs that agree on L places. Say the shared start uses d[i] blocks of kind i. The start can be written in L!/Π d[i]! ways. Each clerk then finishes in (n-L)!/Π (c[i]-d[i])! ways, and this number is squared. The factorials of L and n-L are outside. What is left is a product over kinds, so multiply the polynomials Σ_d x^d/(d!·(c[i]-d)!²). Their product has degree n, and merging them costs O(n²) in total.

## Writing The Solution

Read the input, call `totalOpening`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shared-opening-of-all-messages-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: counting the endings once. Both clerks finish on their own, so the count of endings is squared.

**Swap the sum over pairs for a sum over lengths, then let each letter kind be one polynomial.**
