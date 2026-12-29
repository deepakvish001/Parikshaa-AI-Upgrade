There are `n` towns and `m` two-way roads, and 20 road permits numbered `0` to `19`; permit `b` costs `2^b` rupees. Road `j` has a number `mask`: a van may use it only if it owns **every** permit whose bit is set in `mask`. **Find the smallest total fee of a set of permits that lets the van drive from town `1` to at least `need` of the `s` shop towns. If even all 20 permits are not enough, print -1.**

- A permit is bought once and then works on every road, any number of times.
- Two towns may be joined by more than one road, and a road may lead back to the same town.
- Town `1` may be in the shop list; it is always reached.

Write the function `minPermitFee(n, need, shops, roads)` (in Python and C: `min_permit_fee`) that returns this fee.
