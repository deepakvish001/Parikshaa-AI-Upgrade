At nine, twenty small programs of Nandini's accounting firm begin to read ledgers, all with one shared token. If the ledger service has dropped the token, each of them signs in again. But **a new sign-in ends the token before it**, so they throw each other out, and the service calls to ask why the firm signs in so often.

**Write the class `TokenDesk`**, which all programs share.

- `TokenDesk(signin, token)` is made once, with the token we hold.
- `await signin.new_token()` signs in and returns a new token. It takes some seconds. It may raise `SignInFailed`.
- `async def get(self, refused=None)` returns a token. A program calls `get()` when it begins. If the service then answers `401`, it calls `get(refused=token)` with the token that was refused, and tries once more.

The rules:

- While a sign-in is running, everybody who calls `get` waits for **that one**. There is never a second beside it.
- When it succeeds, all who waited get its token. When it raises `SignInFailed`, all who waited get this error, and nobody tries again by himself. The next `get` after that starts a new sign-in.
- When no sign-in is running: if we hold a token and it is not the refused one, return it at once. Perhaps another program has renewed it already.
- Otherwise start a sign-in. A token that was refused is never given out again, even if the new sign-in fails.

The program around your class moves its own clock and plays the service and the programs. At one and the same moment, the service drops tokens first, then sign-ins end, then the programs act in the order of the list.
