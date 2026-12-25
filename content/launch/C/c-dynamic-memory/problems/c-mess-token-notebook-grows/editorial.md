## Problem

**How do you add a token to a notebook that has no fixed size?**

```text
Input                Output
2                    5 8 3 1 150
2 5 10 20 30 40 50   0 0 0 0 0
4 0
```

With `first = 2` the capacity is 2, then 4 at the third token, then 8 at the fifth. That is three calls, and the sum is 150.

## Understand The Problem

- `size` is the number of tokens, `cap` the number of places.
- The number of calls shows whether you grew only when needed.

> **Note:** the empty book has a `NULL` pointer, which `resize` accepts.

## Coming Up With The Solution

### Example 1: first size three

Take `first = 3` and tokens 4, 1, 6, 9. The book is empty and full at once, since `size` and `cap` are both 0, so `resize` gives 3 places. Three tokens go in. For the fourth, `size` equals `cap` again, so the capacity becomes 6. The book ends with size 4, capacity 6 and two calls.

**Why this example?** it shows both kinds of growing, the first and the doubling.

### Brute force

Make the block one place longer every time. The answer is right, but every call may copy all the old tokens, so many tokens cost a lot of work.

### Optimal

Check for room before writing. When `size == cap`, choose the new capacity, call `resize` with that many integers in bytes, and keep the returned pointer, because the block may have moved and the old address is then dead. The old tokens come along. Doubling means that for `n` tokens there are only about `log n` calls and the total copying stays near `n`.

## Writing The Solution

Read the input, call `add_token`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: forgetting to store the returned pointer, or growing on every token.

**Full means `size == cap`; then double.**
