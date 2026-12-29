Keep an access token and renew it shortly before it ends, so that a long job never holds a dead one.

Every night a program copies all the clients' ledgers. It signs in once at the start. Some nights half of the ledgers are missing, because the token ended midway.

**Write the class `TokenBox`.** The program calls `get()` before every ledger; `get()` **returns a token that can be used now**.

- `TokenBox(signin, clock)` is made once, at the start of the night. It holds no token yet.
- `clock.now()` is the time in seconds.
- `signin.new_token()` signs in and returns `{"access_token": "t1", "expires_in": 3600}`: the token, and how many seconds it lives. This call itself takes some seconds.

The rules:

- Give out the same token as long as it has enough life left. Sign in only when it is needed.
- To be safe, count a token's life **from the moment before the call** that brought it.
- Renew early. The margin is `60` seconds, but never more than half of the token's life: `min(60, expires_in // 2)`. When the life left **is equal to the margin or less**, `get()` signs in again.
- A token that has just come is given out as it is, even if the sign-in was slow.
