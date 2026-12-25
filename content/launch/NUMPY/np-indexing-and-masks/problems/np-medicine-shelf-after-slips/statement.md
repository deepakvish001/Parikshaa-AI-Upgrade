A hospital pharmacy has `n` medicines numbered from `0`. `stock[i]` is the number of strips of medicine `i` in the morning. During the day `k` slips come in: slip `j` says that medicine `med[j]` changes by `qty[j]` strips (positive for a delivery, negative for an issue). One medicine may have many slips.

At night **all slips of a medicine are added to its morning stock first**. Only then is the total fixed: below `0` it becomes `0`, and above `cap` it becomes `cap`, the size of a shelf.

**Write `close_shelf(stock, med, qty, cap)`** that returns three arrays:

1. the night stock of all `n` medicines,
2. the numbers, in increasing order, of the medicines whose total was below `0`,
3. the numbers, in increasing order, of the medicines whose total was above `cap`.

`stock`, `med` and `qty` are `int64` arrays. Do not change them.
