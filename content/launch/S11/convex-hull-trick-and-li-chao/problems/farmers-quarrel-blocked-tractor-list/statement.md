`n` tractors are for hire, numbered `1` to `n`. Tractor `i` costs `fee[i] + rate[i] * h` rupees for a job of `h` hours.

`q` farmers come, one by one. Each farmer has a job of `h` hours and a list of tractors he will **not** hire, because he has quarrelled with their owners. The list may be empty. It has no number twice, but it is in **no particular order**. Farmers do not affect each other: a tractor is never used up.

**For each farmer, find the smallest cost among the tractors that are not on his list.** If every tractor is on the list, the answer is `-1`.

Write the function `cheapestAllowed(n, q, fee, rate, h, banned)` (in Python: `cheapest_allowed`), where `banned[j]` is the list of farmer `j`, and return the `q` answers. In C the lists come in one array: farmer `j` owns `banned[start[j]]` to `banned[start[j+1]-1]`.
