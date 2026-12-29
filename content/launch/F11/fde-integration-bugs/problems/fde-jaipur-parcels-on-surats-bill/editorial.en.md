## What we saw

One parcel sent as Jaipur, and the courier wrote:

```
{"parcel":"SP-1","branch":"surat","fragile":false,"to":"Meenal","pin":"411004"}
```

The tablet says `jaipur`, the courier says "nobody told us". Both are honest. So the word is lost between them, and between them there is only our server.

## What to ask next

`GET /courier/last-call` shows what came out on the other side: `x-api-key` and `content-type` are there, `x-branch` is not. Those two we write ourselves; the missing one we copy. So the copying is under suspicion:

```js
const value = req.headers["X-Branch"];   // undefined, always
```

HTTP does not care about capital letters in header names. Node therefore writes them **all in small letters**: the value lies under `x-branch`. An object in JavaScript does care, and answers `undefined` without a word. `if (value)` then skips it politely.

The way back works, and that is what makes the fault hard to see. `answer.headers.get("X-Parcels-Left")` is not a plain object but a `Headers`, and its `get` accepts any spelling.

## The repair

Express has the same kind of question for a request:

```js
const value = req.get(name);
```

It heals all three names at once. The two vans on Saturday were the same fault: the `Idempotency-Key` never arrived either.

## Repairs that only look right

- **Only `X-Branch`.** The report names it, so it is repaired by hand. The second van still comes, and glass still travels without a warning.
- **Hand on everything.** Then our staff's cookie travels to another company. A list of what may pass is right; only the look-up was wrong.
- **Always send all three.** A counter that says nothing now sends the text `undefined`, and the courier opens a bill for a branch of that name.

## What to tell the customer

"Your tablet was right. Our server dropped the branch on the way. From now on Jaipur's parcels are on Jaipur's bill; for December we send the courier the list to move them."

## How to see it sooner

In a relay, test each header that must pass by name, with a server at the other end that shows what arrived. And let a missing branch be a line in the log: a default that costs money should not be silent.

[[code-tabs]]
