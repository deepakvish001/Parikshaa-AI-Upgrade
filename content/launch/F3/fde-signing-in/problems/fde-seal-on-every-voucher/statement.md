Send one request with a seal, so that the receiver can see that nothing was changed on the way.

An accounting firm writes vouchers into a dairy's ledger. The dairy's system works out the seal from the bytes that arrive and compares.

**Write `send_signed(wire, clock, key_id, secret, request)`.** `request` has a `method`, a `path` (with its query, if it has one) and a `record`: a dict, or `None` when there is nothing to send. Call `wire.send(method, path, headers, body)` **once** and **return what it returns**. `body` is `bytes`.

**The body.** For `None` it is empty: `b""`. For a dict it is its JSON in UTF-8: no spaces after `,` and `:`, the keys in the order they have, letters such as `ā` as themselves (not `\u0101`). An empty dict is still a record: its body is `{}`.

**The seal.** Four lines, joined by `\n`, with no `\n` at the end:

1. the method in capital letters
2. the path, exactly as it is sent
3. the time: `clock.now()`, whole seconds
4. the SHA-256 of the body, in small hex letters

The seal is the HMAC-SHA256 of this text with `secret`, both in UTF-8, in small hex letters.

**The headers.** `X-Key` is `key_id`, `X-Time` is the time as text, `X-Seal` is the seal. When there is a body, add `Content-Type` with `application/json`; without a body leave it out. Send the method in capital letters too.

The time may move on between two calls of `clock.now()`.
