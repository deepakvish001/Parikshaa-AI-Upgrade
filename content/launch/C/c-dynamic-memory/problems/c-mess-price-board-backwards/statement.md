The mess cook writes the prices of the day on a board, **last item first**. The number of items changes every day, so the board is made when it is needed and removed at night.

**Write two functions.**

- `int *make_board(const int *price, int n)` asks for a block of `n` integers with `take`, fills it with the prices in reverse order and returns it. For `n = 0` it returns `NULL`.
- `void close_board(int *board)` returns the block with `give_back`.

`take(bytes)` and `give_back(p)` are already written. They work like `malloc` and `free`, and they count the blocks you still hold. **Use only these two.** `take(0)` gives `NULL`.

The program calls your functions once a day and prints the board and the count.
