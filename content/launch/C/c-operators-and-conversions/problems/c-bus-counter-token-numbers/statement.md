A bus pass counter gives numbered tokens. Two global variables are declared for you: `next_token`, the number the next person will get, and `serving`, the number called last. At the start `next_token` is `s` and `serving` is `s - 1`. Tokens from `serving + 1` to `next_token - 1` are waiting.

**Write three functions.**
- `issue_token()` gives out `next_token`: it returns that number, and `next_token` grows by one.
- `call_next()` moves `serving` up by one and returns the new number. If nobody is waiting, it changes nothing and returns `-1`.
- `cancel_last()` takes back the newest waiting token: `next_token` goes down by one and the function returns the number taken back. If nobody is waiting, it returns `-1`.

The program around them reads the events and prints what each call returns.
