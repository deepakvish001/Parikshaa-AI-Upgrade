**Write `close_shelf(stock, med, qty, cap)`** that returns three arrays:

1. the night stock of all `n` medicines,
2. the numbers, in increasing order, of the medicines whose total was below `0`,
3. the numbers, in increasing order, of the medicines whose total was above `cap`.

`stock[i]` is the morning number of strips of medicine `i` (numbered from `0`). Slip `j` changes medicine `med[j]` by `qty[j]` strips (positive for delivery, negative for issue); one medicine may have many slips. **All slips of a medicine are added to its stock first.** Only then is the total fixed: below `0` becomes `0`, above `cap` becomes `cap`.

`stock`, `med` and `qty` are `int64` arrays. Do not change them.
