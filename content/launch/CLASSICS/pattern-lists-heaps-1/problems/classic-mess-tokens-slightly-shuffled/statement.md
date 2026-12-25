At the mess counter, students drop their token slips into a tray. The slips are almost in order of token number, but not fully. The manager knows one thing for sure: **every slip is at most `k` places away from the place it would have in the sorted list.**

The tray holds `n` slips, and `n` can be large. `k` can be in the thousands.

**Sort the slips in increasing order of token number.** The same number may appear on more than one slip; then it is printed as many times as it appears.

Write the function `sortNearly(n, k, tokens)` (in Python and C: `sort_nearly`) that sorts the tokens. An answer that does about `n · log k` work is expected.
