## What we saw

Two events through `/page/send`, the same secret:

```
{"type":"paid","order":1,"amount":499,"by":"card"}               200
{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}      401
```

The secret is right, or the first would fail as well. The payment page tells the truth, and so does our `401`.

## What to ask next

What is different? Not the news, only its **spelling**: a space after each colon, and `499.00`. Who in our shop could care about a space? Only the signature. So: which text do we work it out from?

```js
isSigned(JSON.stringify(req.body), …)
```

`express.json()` has read the body long before, and thrown the text away. `JSON.stringify` writes a **new** text: no spaces, `499` in place of `499.00`, `₹` in place of `\u20b9`. As long as the page happened to write just like `JSON.stringify`, both were equal. That was luck, and on Monday it ended.

## The repair

The bytes must be kept at the moment when the body is read. The parser has a place for that:

```js
app.use(express.json({ verify: (req, res, bytes) => { req.bytes = bytes; } }));
```

and the signature is worked out from `req.bytes`. The other good way: `express.raw({ type: "*/*" })` for this one address, **before** `express.json()`, and `JSON.parse` after the check.

## Repairs that only look right

- **Try a second spelling.** Add the spaces by hand: `499.00` still fails, and the next version of the page breaks it again.
- **Let it pass if a signature is there.** UPI works at once. So does a payment written by a stranger.
- **Turn the bytes into text letter by letter** (`latin1`). It works until a buyer writes a note in Hindi.
- **`express.raw` for the whole shop.** The events are right, and `POST /orders` no longer understands anyone.

## What to tell the customer

"The payment page did nothing wrong. Our check depended on how their text was written. From today it does not. Please ask them to send the UPI events since Monday once more, then your 61 orders are right without handwork."

## How to see it sooner

Save one real body from the other side, byte by byte, as a test. A test that builds its body with `JSON.stringify` has the fault built in and stays green.

[[code-tabs]]
