A dairy at town `1` delivers to shops in other towns. There are `n` towns and `m` two-way roads. There are 20 kinds of road permits, numbered `0` to `19`, and permit `b` costs `2^b` rupees. Road `j` has a number `mask`: the van may use the road only if it owns **every** permit whose bit is set in `mask`.

A permit is bought once and then works on every road, any number of times. The dairy has a list of `s` shop towns. It must be able to drive from town `1` to **at least `need`** of these shops.

**Find the smallest total fee of a set of permits that makes this possible. If even all 20 permits are not enough, print -1.**

Write the function `minPermitFee(n, need, shops, roads)` (in Python and C: `min_permit_fee`) that returns this fee.
