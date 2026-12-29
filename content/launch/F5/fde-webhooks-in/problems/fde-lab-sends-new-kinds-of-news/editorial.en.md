## The idea

The status of a webhook answers one question only: **did you get it?** It does not say whether we like it. For the lab's system every `4xx` or `5xx` is a failed delivery. It tries again, and after enough failures it decides that nobody lives at our address.

So a type that we do not handle is no error. We received it, we have nothing to do, and we say `200`. An error is kept for a body that is no event at all.

## Step by step

**1. Refuse what has no type.** Missing, empty, or a number: `typeof event.type !== "string"` covers the first and the last.

**2. Name the types that you handle.** A `switch` with one `case` for each type compares the whole text. Everything else falls to `default`.

**3. Count the rest.** A quiet `200` has a price: if the lab one day sends something important, nobody would see it. The count makes it visible.

```js
unhandled.set(event.type, (unhandled.get(event.type) ?? 0) + 1);
```

`Object.fromEntries` turns the `Map` into the object that the answer needs.

## Common mistakes

- `if cleared … else reject`: a new type `bag.recounted` then throws away good blood.
- `404` or `400` for a new type "so that they notice". They will not; their system switches us off.
- Dropping it without a trace. At the next meeting, show the lab's team and your customer this list and ask which types matter.

## The whole solution

[[code-tabs]]
