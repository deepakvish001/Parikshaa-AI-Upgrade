## The idea

Anybody in the world can write to a webhook's address. To check a signature we need the whole body, so **the body is read before we know who sent it**. The only protection at this moment is to read no more than an honest sender ever sends. The collector's messages are a few hundred bytes, so 2,048 is plenty. The office's list needs more, and it gets more, at its own address.

One limit for the whole server is always wrong for somebody: too small for the list, or far too large for the webhook.

## Step by step

**1. A reader for each route.** The parser is a middleware, so it can stand in the route itself:

```js
app.post("/collector/events", express.json({ type: () => true, limit: 2048 }), …)
```

A number for `limit` means bytes. The parser looks at `Content-Length` first and refuses at once. If that header is missing, it counts while it reads, and stops.

**2. Whatever the `Content-Type`.** By default `express.json()` passes over a body with another type and leaves `req.body` undefined. `type: () => true` reads all of them. A request with no body at all still has none, so the route asks.

**3. Two errors, one place.** The parser does not answer; it passes an error on. Its `type` tells which one, and `err.limit` holds the limit that was passed. Without this function Express sends an HTML page.

## Common mistakes

- Reading everything first and asking `text.length` afterwards. The memory is used by then, and letters are not bytes: 2,000 Hindi letters are 6,000 bytes.
- Answering `400` for a long body. `413` tells the sender's support what to look at.

## What to tell the customer

"Your list uploads again, and the payments' address now refuses anything that is larger than a payment."

## The whole solution

[[code-tabs]]
