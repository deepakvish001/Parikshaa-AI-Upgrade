## The idea

`JSON.parse` followed by `JSON.stringify` does not give back what came in. Spaces and line breaks are lost, a field that stood there twice is there once, and a whole number above `9007199254740991` may change, since JavaScript keeps numbers with only so many digits. That is what happened to the bag here: the lab was right and our reading was wrong.

So keep the **raw body**: the bytes, before anyone reads them. It ends arguments with the other side in a minute, lets you play a message again after you mend a fault, and a signature is worked out over exactly these bytes.

## Step by step

**1. Take the bytes.**

```js
app.use(express.raw({ type: () => true }));
```

`express.json()` looks at the `Content-Type` and lets everything that is not `application/json` pass by, unread. Here `req.body` is a `Buffer` for every type. With no body at all it is not one, so we put an empty `Buffer` in its place.

**2. Read a copy.** `JSON.parse` stands in a `try`. Its result is used for `type` alone. `event?.type` also covers a body that is just `null`, which is right JSON.

**3. Keep it in both cases.** The broken message is the one that support will ask about first. So `push` comes before the answer, not after a successful read.

**4. Count bytes, not letters.** `raw.length` of a `Buffer` is in bytes; the `length` of a text is not.

## Common mistakes

- Keeping `req.body` after `express.json()` and "making it a text again".
- Keeping only messages that could be read.
- Raw bodies hold private data of donors. Agree with the customer who may read them and after how many days they are deleted.

## The whole solution

[[code-tabs]]
