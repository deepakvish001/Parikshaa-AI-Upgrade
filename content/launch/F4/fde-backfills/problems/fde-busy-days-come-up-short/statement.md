A vigilance officer looks for stolen electricity in five years of readings from farm pumps. After the copy she says: "In the sowing weeks there are far fewer readings than my people wrote down. The quiet weeks are complete."

The board's old server answers one kind of request: `board.fetch(a, b)` returns the readings from day `a` to day `b`, both included, in the order of the days. But it **never returns more than `cap` rows**. If there are more, it leaves out the rest and says nothing. So an answer with fewer than `cap` rows is complete, and one with exactly `cap` rows may or may not be: you cannot tell.

**Write `fetch_all(board, first, last, cap)`.** Days are whole numbers here: day 1 is the first day of the archive.

- Ask for the whole period first.
- If the answer may be cut, throw it away and ask for the two halves of the period instead, the earlier half first, each by the same rule. For a period of `n` days the first half has `n // 2` days.
- A single day cannot be cut into halves. If its answer may be cut, keep the rows you got and note the day: somebody must ask the board about it.

Return a pair: the list of all rows, in the order of the days, and the list of the noted days, in order.
