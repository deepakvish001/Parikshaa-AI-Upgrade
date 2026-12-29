**For each of `q` rides `l r a b`, find how many signals are checked.** `n` signals stand on a road, `1` to `n`; signal `i` was made by company `m_i`.

An inspector rides from `l` to `r`, both included, never turning back, with two different companies `a` and `b`:

- check the first signal of company `a` met;
- then the next one of company `b` after it;
- then the next of company `a`, and so on until past `r`.

Other signals are not checked.

Write `signalsChecked(n, maker, rides)` (in Python and C: `signals_checked`) that returns the answers in order.
