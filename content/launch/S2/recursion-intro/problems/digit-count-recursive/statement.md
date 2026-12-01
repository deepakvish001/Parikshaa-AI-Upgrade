Mr. Iyer's ration shop prints a token for every customer. Before printing a token number, the printer must know **how many digits** the number has, so that it leaves the right width on the slip. Token numbers start at 0, and the number 0 is printed as one digit, `0`.

You get `t` token numbers. **For each number `n`, print how many digits it has.** Numbers have no leading zeros.

Write it with one recursive function and no loop:

- `digitCount(n)` returns the number of digits of `n`.
- The base case is `n < 10`: a number from 0 to 9 has exactly 1 digit.
- In the recursive case, cut off the last digit: `n / 10` has one digit less, so `digitCount(n)` is `digitCount(n / 10) + 1`.

Numbers can be as big as `10^18` (which has 19 digits), so use 64-bit integers. The recursion is at most 19 calls deep.
