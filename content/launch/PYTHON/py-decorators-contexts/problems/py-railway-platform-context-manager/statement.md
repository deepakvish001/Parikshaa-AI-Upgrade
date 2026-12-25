A station has platforms `1` to `n`. A train holds a platform while some work goes on, and the platform must become free again **even if the work fails**.

**Write `occupy(board, p, train, log)` as a generator with `@contextmanager`.** `board[p]` is the name of the train on platform `p`, or `None` when it is free.

- If platform `p` is not free, raise `RuntimeError`. Change nothing and log nothing.
- Otherwise put `train` there, append `in p train` to `log`, and give the block the number of platforms now occupied (the value after `as`).
- When the block ends, normally **or by an exception**, free the platform and append `out p train`. The exception must travel on.

The program around it is written for you. Each request is a chain of blocks, one inside the other. After entering a block it logs `busy` and your value. The work inside the last block may fail. The program ends the request's log with `done`, `failed` or `refused`.
