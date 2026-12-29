You get `t` codes made only of digits. **For each code, print the sum of its digits.** For `0040731` that is `0 + 0 + 4 + 0 + 7 + 3 + 1 = 15`. A code can be up to 5000 digits long, far too long for any number type, so work on it as a **string**. A code may start with `0`.

Write one recursive function and no loop for the sum:

- `digitSum(s, i)` returns the sum of the digits `s[i], s[i + 1], ..., s[n - 1]`.
- The base case is `i == n` (past the last character): the sum is 0.
- The digit of a character is `s[i] - '0'` (in Python `ord(s[i]) - ord("0")`), so `'7'` gives 7.
- Pass the string by reference (`const string&` in C++) and move only the index `i`. Never cut a substring in each call.
- The sum for each code starts with `digitSum(s, 0)`.

A code has at most 5000 digits, so the recursion is at most 5001 calls deep.
