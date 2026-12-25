The library counter has a token machine. Tokens are numbered `1`, `2`, `3`, ... and **a number is never used twice**. At most `limit` people can be waiting at one time. The counter always calls the waiting token with the smallest number, and a person may also leave the queue early.

**Write the class `TokenMachine`** with:

- `TokenMachine(int limit)`.
- `int take()`: a new token joins the queue; returns its number, or `-1` if `limit` people are waiting (then no number is used up).
- `int callNext()`: removes the smallest waiting token and returns it, or `-1` if nobody waits.
- `bool cancel(int token)`: that person leaves; `false` if this token is not waiting.
- `int waiting() const` and `bool isWaiting(int token) const`.

The program around the class is written for you.
