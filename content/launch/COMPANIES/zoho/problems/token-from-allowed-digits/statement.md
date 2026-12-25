A temple office prints tokens, but its printer is old: only some digit keys still work. The working keys are given as a string `keys`.

Tokens are **positive whole numbers** that use only working keys. A key may be used many times. A number never starts with `0`. Tokens are printed in increasing order of their value: the smallest such number first, then the next one.

**Which number is on token number `k`?**

For example, with keys `135` the tokens are `1, 3, 5, 11, 13, 15, 31, ...`. With keys `047` they are `4, 7, 40, 44, 47, 70, ...`.

Write the function `kthToken(keys, k)` (in Python and C: `kth_token`) that returns the number as a string.
