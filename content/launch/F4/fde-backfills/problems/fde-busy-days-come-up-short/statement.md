**Write `fetch_all(board, first, last, cap)`**: fetch all readings from day `first` to day `last` from a server that silently cuts long answers.

An officer looks for stolen electricity in old readings from farm pumps. In our copy the busy sowing weeks have far too few rows.

`board.fetch(a, b)` returns the readings from day `a` to day `b`, both included, in the order of the days, but **never more than `cap` rows**. It leaves out the rest and says nothing. So an answer with fewer than `cap` rows is complete, and one with exactly `cap` rows may be cut: you cannot tell.

Days are whole numbers; day 1 is the first day of the archive.

- Ask for the whole period first.
- If the answer may be cut, throw it away and ask for the two halves of the period, the earlier half first, each by the same rule. For `n` days the first half has `n // 2` days.
- If the answer for a single day may be cut, keep its rows and note the day.

**Return a pair**: the list of all rows, in the order of the days, and the list of the noted days, in order.
