## Problem

**Find how few players can remain after sending neighbouring pairs with close skill away.**

```text
Input     Output
4         0
1 2 3 1
```

In 1 2 3 1 the pair 1 2 is allowed, but taking it leaves 3 and 1, which cannot pair. Taking 2 3 first leaves 1 1, and then nobody is left. So the answer is 0.

## Understand The Problem

- Only two people standing together can be called.
- Their levels may be equal or differ by 1.
- Someone who is far away can become a neighbour later.

> **Note:** The first possible pair is not always a good pair to call.

## Coming Up With The Solution

### Example 1: a partner that waits

Take 3, 6, 6, 4. First the two 6s leave. Then 3 and 4 stand together and differ by 1, so they leave too. The answer is 0, although 3 and 4 were never neighbours at the start.

**Why this example?** It shows that pairs nest inside each other.

### Brute force

Try every allowed pair as the next call, again and again. The number of orders is enormous for 300 people.

### Optimal

A stretch can clear only if its first person has some partner `k` with a close level. Everyone between them must clear on their own, and so must everyone after `k`. This gives `clear[i][j]` from shorter stretches. Then let `left[end]` be the best for a prefix: the last person stays, costing one more, or ends a clearing stretch that starts at `s`, giving `left[s]`.

## Writing The Solution

Read the input, call `fewestLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nets-practice-pairs-fewest-lef-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: using a stack that removes a pair as soon as one appears, which can destroy a better match.

**When removals close the gap, pairs nest, so think in stretches.**
