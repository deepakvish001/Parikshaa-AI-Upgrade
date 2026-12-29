**Write the class `TokenCounter`.** `TokenCounter(board)` serves one department's board. Its method `async def take(self)` returns the new token number: the last number on the board plus `1`, written back. `await board.read()` gives the number and `await board.write(x)` puts `x` on it. There are `d` departments, and many requests for one board run together.

No two patients of a department may get the same token, and patients of a department get tokens in the order they asked. **Departments must not wait for each other.**

The program makes one `TokenCounter` for every department, starts all requests together in input order, and counts the most boards that were being updated at the same moment.
