You get a string `keys` of working digit keys and a number `k`. **Return the `k`-th token.**

- Tokens are **positive whole numbers** that use only the digits in `keys`.
- A digit may be used many times. A number never starts with `0`.
- Tokens are in increasing order of value.

For example, with keys `135` the tokens are `1, 3, 5, 11, 13, 15, 31, ...`. With keys `047` they are `4, 7, 40, 44, 47, 70, ...`.

Write the function `kthToken(keys, k)` (in Python and C: `kth_token`) that returns the number as a string.
