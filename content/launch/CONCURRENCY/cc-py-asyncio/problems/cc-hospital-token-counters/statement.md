A hospital has `d` departments. Each department keeps its last token number on a slow display board. To give a new token, the counter reads the board, adds `1`, and writes the new number back. Patients come all at once, so several requests for one board run together.

**Write the class `TokenCounter`.** `TokenCounter(board)` serves one board. Its method `async def take(self)` returns the new token number. `await board.read()` gives the number on the board and `await board.write(x)` puts `x` on it.

No two patients of a department may get the same token, and patients of a department get tokens in the order they asked. **Departments must not wait for each other.**

The program makes one `TokenCounter` for every department, starts all requests together in input order, and counts the most boards that were being updated at the same moment.
