A parcel needs postage of exactly `s` rupees. The post office drawer has `n` kinds of stamps. Kind `i` is worth `value[i]` rupees, and only `stock[i]` stamps of that kind are left.

The clerk chooses how many stamps of each kind to stick on, from `0` up to its stock. The order on the parcel does not matter: two ways are different only if **some kind is used a different number of times**. Two kinds are different kinds even if they are worth the same.

**Count the ways to make exactly `s`, modulo `1000000007`.**

Write the function `countPostage(s, value, stock)` (in Python and C: `count_postage`) that returns the count.
