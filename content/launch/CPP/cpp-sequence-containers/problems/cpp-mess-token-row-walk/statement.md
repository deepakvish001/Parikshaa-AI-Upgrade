In a hostel mess `n` students stand in a row. Each one holds a mess card with a balance. A negative balance means the student owes money.

The mess manager checks parts of the row: the students from place `l` to place `r`. **Write the function `readRow(first, last)`.** `first` is an iterator to the first balance of the part, and `last` is an iterator just past its end. The function prints the total of the balances in the part, a space, and the highest balance in it, then a new line.

A part may hold no student (`l = r + 1`, so `first == last`). Then print `0 none`.

The program around the function reads the input and calls it once for every part.
