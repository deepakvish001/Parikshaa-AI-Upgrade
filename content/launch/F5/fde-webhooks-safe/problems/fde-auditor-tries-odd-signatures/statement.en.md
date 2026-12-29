A federation of 40 housing societies sent an auditor to look at our server before it signs. Her letter says:

> 1. You compare secrets with `===`. It stops at the first wrong letter, so the time of your answer tells how much was right.
> 2. On your trial server you had already changed that. There, a signature of five letters gave `500`.
> 3. There, the right signature with `zz` behind it was accepted.

**Write `sameSecret(sent, right)` in `compare.js`.** It answers `true` if both are the same text, else `false`. The rest is ready: `server.js` uses it for the collector's signature in `X-Pay-Signature` and for the office's key in `X-Office-Key`. On `false` it answers `401`.

- `sent` is what a stranger wrote: missing (`undefined`), empty, short, very long, with letters such as `é`. The function never throws.
- "The same" means letter for letter. `AB12` is not `ab12`, and nothing may be added at the end.
- `right` is ours. If it is not set (`undefined` or empty), **nothing** is the same, not even an empty `sent`.
- The comparing is done by `timingSafeEqual` from `node:crypto`. It wants two buffers of the same size, and throws if they are not.
- The office chose its key itself, so its length must not show either. Nothing may end early because the lengths differ: `compare.js` does not look at `.length`.

The last two points no request can show, so a check reads them in `compare.js`. For trying out, `POST /collector/sign` with `{"text": "…"}` gives the collector's signature of a text. The server listens on `process.env.PORT`.
