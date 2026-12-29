## The idea

A signature is made over **bytes**, not over meaning. The old code read the body into an object, wrote it out again with `JSON.stringify`, and checked the signature of that new text. For `{"id":"pay-1","amount":1800}` both texts happen to be equal. For the seven flats they were not: `2500.00` comes back as `2500`, `\u0930` comes back as the Hindi letter itself, and spaces are gone. The money was real, the signature was right, and we checked it against a text that nobody had sent.

"60 work, 7 do not" is the typical sign of this fault. When a signature fails for some messages only, compare the raw bodies of a good and a bad one before you look at the secret.

## Step by step

**1. Keep the bytes.** `express.raw({ type: "*/*" })` puts a `Buffer` into `req.body`. It belongs to this one route.

**2. Mind the order.** A body can be read once. With `app.use(express.json())` above the route, the bytes are gone before `express.raw` gets its turn. So the route stands first, and `express.json()` comes after it for the office.

**3. Signature first, then JSON.** Only a body that is really from the collector is worth reading. `JSON.parse` takes the `Buffer` directly. It can fail even on a signed body, so it has a `try` of its own.

## Common mistakes

- Making the text "nearly the same", with a space here and two decimals there. The next message differs in another way.
- `trim()` before the check: a line break at the end was signed too.
- `express.raw` for the whole app: now the office's cash arrives as bytes.

## What to tell the customer

"Your seven payments are safe at the collector. The fault was on our side and is mended; we have asked them to send these seven again."

## The whole solution

[[code-tabs]]
