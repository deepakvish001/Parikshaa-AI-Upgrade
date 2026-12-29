For every position `j`, find the expected minutes to type a line of `n` letters if only position `j` never fails.

When the sheet has the first `i − 1` letters, letter `i` is typed. One attempt takes one minute and is correct with probability `a[i]` percent.

- If correct, the sheet now has `i` letters.
- If wrong, that attempt is thrown away and the last correct letter is also erased, so the sheet has `i − 2` letters. An empty sheet stays empty.

Practising position `j` makes `a[j]` equal to `100`. Only one position is practised.

**For every `j` from `1` to `n`, return the expected number of minutes to finish,** modulo `998244353`. A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `timesWithPractice(n, a)` (in Python and C: `times_with_practice`) that returns the `n` values.
