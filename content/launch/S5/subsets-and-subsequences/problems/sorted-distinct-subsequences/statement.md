A **subsequence** of a word `s` keeps some of its letters in order; from `noon` you can get `noo`.

**Print every different non-empty subsequence of `s`, one per line, in dictionary order, then how many there are.** A word made in several ways appears once: from `aba` the first `a` and the last `a` give the same `a`. In dictionary order a word that starts another comes first: `a`, then `ab`, then `b`.

Write a recursive function `collectSubsequences(s, i, cur, found)` (in Python and C: `collect_subsequences`). Letters `0` to `i − 1` are decided and `cur` holds the kept ones. It skips letter `i`, then keeps it, and at `i = |s|` adds `cur` to `found` if not empty. Make `found` a set and sort it before printing.
