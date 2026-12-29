Kavita opened her stationery shop's cash book on the accounting firm's page and saw the sales of a cement dealer. The firm has 300 clients, each client gives its own permission, and two of them have the same name. The part that keeps the tokens must be written anew.

**Write the class `LedgerDesk`.** It is made once, `LedgerDesk(signin, api, clock)`, and serves all clients.

- `signin.new_token(client_id, scope)` returns `None` when this client gives us no permission; otherwise `{"token": …, "expires_in": …, "client": …}`. `client` is the ID of the client who really gave it. It can be another one: an owner with two shops was signed in as the other shop when he clicked "Allow".
- `api.get(path, token)` returns `{"status": …}`, and with status `200` also `"client"`, whose data this is, and `"rows"`.
- `clock.now()` is the time in seconds.

**`fetch(client, scope, path)`**: `client` is `{"id": "C104", "name": "Sharma Traders"}`; only the ID is unique. Return the rows, or a word or number as below.

1. Keep tokens and use them again, but only for the same client **and** the same scope, and only while more than `60` seconds of life are left. Otherwise sign in. Use a token that has just come, however short its life.
2. If the sign-in gives `None`, return `"no permission"`. If its `client` is not our client, return `"wrong client"`, and neither use nor keep that token.
3. If the service answers `401`, throw this token away, sign in again (rule 2 holds here too), and ask once more. If it is `401` again, throw that token away as well and return `401`.
4. If the answer is `200` but its `client` is not ours, show nobody these rows: throw the token away and return `"wrong client"`. Do not ask again.
5. Any other status: return it. The token stays.

**`leave(client)`**: the client leaves the firm. Forget all tokens of this client, and only of this one.
