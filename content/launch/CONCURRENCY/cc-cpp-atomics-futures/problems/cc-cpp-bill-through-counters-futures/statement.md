A bill passes through `k` desks, each a thread. **Write the function**
`void desk(std::future<long long> before, std::promise<long long> after, int id, Work work)`.

- It waits for the total from the desk before it. When it arrives as `x`, the new total is `work(id, x)`. Send it through `after`.
- `work` may throw **anything**: an `OutOfStock` (it has a field `missing`), another standard exception, or a plain `int`. The same exception, of the same type, must reach the far end through `after`.
- If `before` already brings an exception, pass it on unchanged and **do not call** `work`.

The program that starts the desks and reads the last future is written for you.
