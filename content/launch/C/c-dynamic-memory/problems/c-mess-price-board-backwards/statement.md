Write two functions that make a copy of the day's prices **in reverse order** (last item first) and remove it later.

- `int *make_board(const int *price, int n)` asks for a block of `n` integers with `take`, fills it with the prices in reverse order and returns it. For `n = 0` it returns `NULL`.
- `void close_board(int *board)` returns the block with `give_back`.

`take(bytes)` and `give_back(p)` are already written. They work like `malloc` and `free`, and they count the blocks you still hold. **Use only these two.** `take(0)` gives `NULL`.

The program calls your functions once a day and prints the board and the count.
