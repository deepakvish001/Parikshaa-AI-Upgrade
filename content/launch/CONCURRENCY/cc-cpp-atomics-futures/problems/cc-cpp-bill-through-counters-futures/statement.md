A big shop passes every bill through `k` desks. Each desk is a thread. It waits for the bill from the desk before it, does its own work and passes the new total on.

**Write the function**
`void desk(std::future<long long> before, std::promise<long long> after, int id, Work work)`.

- When the bill arrives with total `x`, the new total is `work(id, x)`. Send it through `after`.
- `work` may throw **anything**: an `OutOfStock` (it has a field `missing`), another standard exception, or a plain `int`. The same exception, of the same type, must reach the far end through `after`.
- If `before` already brings an exception, pass it on unchanged and **do not call** `work`.

The program starts the desks, gives the first one the starting total and reads the last future. It is written for you.
