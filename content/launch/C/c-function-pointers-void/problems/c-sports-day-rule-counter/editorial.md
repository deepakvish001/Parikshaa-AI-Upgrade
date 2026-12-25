## Problem

**How many values pass a rule that is handed to your function as a function pointer?**

```text
Input      Output
3 1        2 41168
40 55 30
1 40
```

The limit is 40 and the rule is "at least". 40 and 55 pass, 30 does not, so the count is 2.

## Understand The Problem

- The last parameter is the address of a function; `rule(x, limit)` calls it.
- A yes is any non-zero number, so it is not always 1.
- The record changes if a call is missing, repeated or out of order.

> **Note:** your function must work with a rule it has never seen.

## Coming Up With The Solution

### Example 1: a rule that answers with a big number

Take the values 3 and 9 with the "below" rule and limit 8. For 3 the rule answers 5, which means yes. For 9 it answers 0, which means no. The count is 1, not 5.

**Why this example?** adding the answers would report 5 passing values out of 2.

### Brute force

One could write the four conditions again inside the function and choose between them. But the function only receives a pointer, so it would have to compare addresses, and a new rule would break it.

### Optimal

Keep a counter at zero. For each index from 0 to n-1 call `rule(a[i], limit)` once. If the result is not 0, add one. The function knows nothing about the rule, which is the point of a callback: the caller decides what to check, your loop decides how to walk. The cost is n calls for each query.

## Writing The Solution

Read the input, call `countPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: writing `count += rule(a[i], limit)`, which is right only when every yes is exactly 1.

**A callback's yes is non-zero, not one.**
