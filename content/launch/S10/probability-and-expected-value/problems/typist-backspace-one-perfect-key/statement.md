Meena types a line of `n` letters. When the sheet has the first `i − 1` letters, she types letter `i`. One attempt takes one minute and is correct with probability `a[i]` percent.

- If it is correct, the sheet now has `i` letters.
- If it is wrong, she throws that attempt away and also erases the last correct letter, so the sheet has `i − 2` letters. An empty sheet stays empty.

Before starting, her teacher may practise **one** position `j` with her. Then `a[j]` becomes `100`.

**For every `j` from `1` to `n`, find the expected number of minutes to finish the line if only position `j` is practised**, modulo `998244353`. A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `timesWithPractice(n, a)` (in Python and C: `times_with_practice`) that returns the `n` values.
