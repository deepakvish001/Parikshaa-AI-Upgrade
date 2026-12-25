On a straight road stand `n` traffic signals, numbered `1` to `n` from left to right. Signal `i` was made by company `m_i`.

An inspector rides from signal `l` to signal `r`, both included, and never turns back. She has two different companies in mind, `a` and `b`, and checks their signals **in turn**:

- first she checks the first signal of company `a` that she meets;
- then the next signal of company `b` after it;
- then the next signal of company `a` after that, and so on, until she passes signal `r`.

She rides past every other signal without a check.

**For each of `q` rides, given as `l r a b`, find how many signals she checks.**

Write the function `signalsChecked(n, maker, rides)` (in Python and C: `signals_checked`) that returns the answers in the order of the rides.
