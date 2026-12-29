Ilias's accounting firm writes vouchers into a co-operative dairy's ledger. The dairy's system wants a seal on every request, so that nobody can change a sum on the way. It works out the seal from the bytes that arrive and compares.

**Write `send_signed(wire, clock, key_id, secret, request)`.** `request` has a `method`, a `path` (with its query, if it has one) and a `record`: a dict, or `None` when there is nothing to send. Call `wire.send(method, path, headers, body)` **once** and return what it returns. `body` is `bytes`.

**The body.** For `None` it is empty: `b""`. For a dict it is its JSON without spaces after `,` and `:`, with the keys in the order they have, letters such as `ā` as themselves (not `\u0101`), in UTF-8. An empty dict is still a record: its body is `{}`.

**The seal.** Four lines, joined by `\n`, with no `\n` at the end:

1. the method in capital letters
2. the path, exactly as it is sent
3. the time: `clock.now()`, whole seconds
4. the SHA-256 of the body, in small hex letters

The seal is the HMAC-SHA256 of this text (in UTF-8) with `secret` (in UTF-8), in small hex letters.

**The headers.** `X-Key` is `key_id`, `X-Time` is the time as text, `X-Seal` is the seal. When there is a body, add `Content-Type` with `application/json`; without a body leave it out. Send the method in capital letters too.

The time may move on between two calls of `clock.now()`, as it does in life. The program around your function prints what went over the wire.
