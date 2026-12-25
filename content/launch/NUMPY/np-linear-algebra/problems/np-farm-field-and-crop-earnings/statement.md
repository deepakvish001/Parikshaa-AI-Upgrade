A farm has `f` fields and grows `c` crops in each. `bags[i][j]` is the number of bags of crop `j` from field `i`. The quality differs from field to field, so each of these lots has **its own price** `rate[i][j]` per bag.

**Write `earnings(bags, rate)`.** Both arguments are integer arrays of shape `(f, c)`. Return two integer arrays: the money earned by every field (`f` values) and the money earned by every crop (`c` values).
