Find the most elements you can pick in order when the strictly rising run may restart once.

`n` pots wait in a line, with sizes `s[1], ..., s[n]`. You walk down the line once and fire some of them in that order.

- Each pot you fire must be **strictly bigger** than the one fired before it.
- **At most once** you may let the kiln cool. The next pot after that can be of **any size**, and from there sizes must again strictly rise.

**Return the largest number of pots you can fire.**

Write the function `mostPots(n, s)` (in Python and C: `most_pots`) that returns this number.
