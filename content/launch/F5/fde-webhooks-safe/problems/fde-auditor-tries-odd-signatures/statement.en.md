Compare a secret that a stranger sent with our own, without showing how much of it was right. **Write `sameSecret(sent, right)` in `compare.js`: `true` if both are the same text, else `false`.**

A customer's auditor looked at our server and wrote:

> 1. You compare secrets with `===`. It stops at the first wrong letter, so the time of your answer tells how much was right.
> 2. On your trial server you had changed that. There, a signature of five letters gave `500`.
> 3. There, the right signature with `zz` behind it was accepted.

`server.js` is ready. It uses the function for the signature in `X-Pay-Signature` and the office's key in `X-Office-Key`, and answers `401` on `false`.

1. `sent` may be missing (`undefined`), empty, short, very long, or hold letters such as `é`. The function never throws.
2. "The same" means letter for letter. `AB12` is not `ab12`, and nothing may be added at the end.
3. If `right` is not set (`undefined` or empty), **nothing** is the same, not even an empty `sent`.
4. Compare with `timingSafeEqual` from `node:crypto`. It wants two buffers of the same size and throws if they are not.
5. The length of our secret must not show either: never end early because the lengths differ. `compare.js` does not look at `.length`.

A check reads the last two rules in `compare.js`. For trying out, `POST /collector/sign` with `{"text": "…"}` gives the collector's signature of a text. The server listens on `process.env.PORT`.
