Write `readRow(first, last)`, which prints the total of the balances in a range, a space, and the highest balance in it, then a new line.

`first` is an iterator to the first balance of the range and `last` is just past its end. The balances belong to mess cards of `n` students standing in a row, and a negative balance means money owed. The range is places `l` to `r`.

A range may hold no student (`l = r + 1`, so `first == last`). Then print `0 none`.
