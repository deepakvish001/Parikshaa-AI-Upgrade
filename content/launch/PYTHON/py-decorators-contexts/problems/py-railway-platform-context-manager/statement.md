Write a context manager that holds a station platform while work goes on and frees it **even if the work fails**. Platforms are numbered `1` to `n`.

**Write `occupy(board, p, train, log)` as a generator with `@contextmanager`.** `board[p]` is the name of the train on platform `p`, or `None` when it is free.

- If platform `p` is not free, raise `RuntimeError`. Change nothing and log nothing.
- Otherwise put `train` there, append `in p train` to `log`, and give the block the number of platforms now occupied (the value after `as`).
- When the block ends, normally **or by an exception**, free the platform and append `out p train`. The exception must travel on.

Each request of the program is a chain of blocks, one inside the other. After entering a block it logs `busy` and your value. The work inside the last block may fail. The program ends the request's log with `done`, `failed` or `refused`.
