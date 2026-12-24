A potter has `n` shaped pots waiting in a line, with sizes `s[1], ..., s[n]`. She walks down the line once and fires some of them in that order. Each pot she fires must be **strictly bigger** than the one fired before it, because the kiln only gets hotter. **At most once** in the walk she may let the kiln cool; the next pot after that can be of **any size**, and from there sizes must again strictly rise.

**Find the largest number of pots she can fire.**

Write the function `mostPots(n, s)` (in Python and C: `most_pots`) that returns this number.
