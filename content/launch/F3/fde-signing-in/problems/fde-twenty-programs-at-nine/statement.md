Build the one place that gives twenty programs their shared token, so that only one of them signs in at a time.

At nine all twenty begin to read ledgers. If the service has dropped the token, each signs in again. But **a new sign-in ends the token before it**, so they throw each other out.

**Write the class `TokenDesk`**, which all programs share.

- `TokenDesk(signin, token)` is made once, with the token we hold.
- `await signin.new_token()` signs in and returns a new token. It takes some seconds and may raise `SignInFailed`.
- `async def get(self, refused=None)` **returns a token**. A program calls `get()` when it begins. If the service then answers `401`, it calls `get(refused=token)` with the refused token, and tries once more.

The rules:

1. While a sign-in is running, everybody who calls `get` waits for **that one**. There is never a second beside it.
2. When it succeeds, all who waited get its token. When it raises `SignInFailed`, all who waited get this error, and nobody tries again by himself. The next `get` after that starts a new sign-in.
3. When no sign-in is running and we hold a token that is not the refused one, return it at once. Perhaps another program has renewed it already.
4. Otherwise start a sign-in. A token that was refused is never given out again, even if the new sign-in fails.

At one and the same moment, the service drops tokens first, then sign-ins end, then the programs act in the order of the list.
