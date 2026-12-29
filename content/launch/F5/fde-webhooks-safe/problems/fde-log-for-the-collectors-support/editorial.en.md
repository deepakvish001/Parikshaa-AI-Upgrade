## The idea

A log leaves the house. It goes to support, into a ticket, into a chat. So the question is not "what must I hide?" but **"what does the reader need?"** The collector's support needs the event's id, its type, the flat, our status, and enough of the phone to be sure of the person. Name these fields one by one. When the collector adds `payer.email` next month, it stays out by itself. A list of things to hide would miss it.

## Step by step

**1. One line, at the end.** `res.on("finish", …)` runs when the answer is out, so the status is known. The middleware stands before the key check and before the reader of the body; then `401` and `400` have their line too. There `req.body` is `undefined`, and `event?.id` becomes `-`.

**2. Digits first, then four of them.**

```js
const digits = (event?.payer?.phone ?? "").replace(/\D/g, "");
```

`slice(-4)` on the text itself would give `4 17` for `98220-144 17`.

**3. The errors.** This is where most logs leak. The ledger's message quotes the whole payment. The error for a broken body quotes the first letters of it, and holds the rest in `err.body`. Without a function for errors, Express prints them on its own. So we catch them and print none.

**4. The address.** The key is in it. `req.originalUrl` does not belong in this log.

## Common mistakes

- Printing the line at the start: every status would be a guess.
- Removing `phone` from a copy of the message and printing the rest: name and handle are still there.

## What to tell the customer

"From today the log can go to them as it is. Yesterday's file holds phone numbers and the key, so we send only its cleaned lines."

## The whole solution

[[code-tabs]]
