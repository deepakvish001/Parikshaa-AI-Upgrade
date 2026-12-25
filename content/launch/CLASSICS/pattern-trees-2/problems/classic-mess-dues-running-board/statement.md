The mess manager keeps `n` account balances, all **different**, in a search tree. A balance is negative when the student has paid in advance. Record `i` holds `key[i]`, and record `1` is at the top. Every record in the left part under a record has a smaller key, and every record in the right part has a larger key.

The new board needs other numbers. **Replace the key of every record by the sum of all keys in the whole tree that are not smaller than it**, its own key included.

Write the function `greaterSum(n, key, left, right)` (in Python and C: `greater_sum`). The arrays use indices `1..n`, and `0` means no record. Return the new values in record order `1..n`; in C, write them into `result[1..n]`.
