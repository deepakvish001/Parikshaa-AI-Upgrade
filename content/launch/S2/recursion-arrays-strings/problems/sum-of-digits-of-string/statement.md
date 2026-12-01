At the railway reservation counter, every ticket has a long code made only of digits, such as `0040731`. The clerk, Mr. Bhatt, checks a ticket by adding up all the digits of its code: for `0040731` that is `0 + 0 + 4 + 0 + 7 + 3 + 1 = 15`.

The codes can be up to 5000 digits long, far too long to fit in any number type, so we work on the code as a **string**. A code may start with `0`.

You get `t` codes. For each code, **print the sum of its digits**.

Write one recursive function and no loop for the sum:

- `digitSum(s, i)` returns the sum of the digits `s[i], s[i + 1], ..., s[n - 1]`.
- The base case is `i == n` (past the last character): the sum is 0.
- The digit of a character is `s[i] - '0'` (in Python `ord(s[i]) - ord("0")`), so `'7'` gives 7.
- Pass the string by reference (`const string&` in C++) and move only the index `i`. Never cut a substring in each call.
- The sum for each code starts with `digitSum(s, 0)`.

A code has at most 5000 digits, so the recursion is at most 5001 calls deep.
