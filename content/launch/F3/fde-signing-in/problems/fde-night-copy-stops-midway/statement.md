Every night a program copies all the clients' ledgers to the accounting firm's own disk. It signs in once at the start and gets a token. Some nights Tenzin finds half of the ledgers missing: the token ended in the middle of the night, and nobody asked for a new one.

**Write the class `TokenBox`.** The program calls `get()` before every ledger, and `get()` returns a token that can be used now.

- `TokenBox(signin, clock)` is made once, at the start of the night. It holds no token yet.
- `clock.now()` is the time in seconds.
- `signin.new_token()` signs in. It returns `{"access_token": "t1", "expires_in": 3600}`: the token, and how many seconds it lives. This call itself takes some seconds.

The rules:

- Keep the token and give out the same one, as long as it has enough life left. Sign in only when it is needed.
- Nobody tells us at which moment of the call the token was made. To be safe, count its life **from the moment before the call**.
- Renew early. The margin is `60` seconds, but never more than half of the token's life: `min(60, expires_in // 2)`. When the life left **is equal to the margin or less**, `get()` signs in again.
- A token that has just come is given out as it is, even if the sign-in was slow.

The program around your class plays the night and prints which token each ledger got and when you signed in.
