## What we saw

One event after the other: all right, one label. Then both in one `Promise.all`:

```
POST /payments/events  200      POST /table/events  200
GET /gifts/72    {"paidBy": null, "packedBy": "Rafiq", "label": null}
```

Two times `200`, and one of the two facts is gone. Send the packing twice at once for a gift that is paid, and two labels come out. Both of Zoya's complaints, on demand.

## What to ask next

Nothing in the log, no error. So write down what each event does, side by side:

| time | paid | packed |
|---|---|---|
| 0 ms | reads the gift: nothing yet | reads the gift: nothing yet |
| 20 ms | sets `paidBy`, writes | sets `packedBy`, writes |
| 40 ms | the gift is paid | the gift is packed, **and not paid** |

Each writes back the **whole** gift as it was at 0 ms, with its own fact added. The later one wipes out the earlier. And neither has seen both facts, so nobody prints.

`await` is the place where another request may walk in. Between `read` and `write` there are up to three of them.

## The repair

For one gift, only one event may be between reading and writing. The others wait in turn:

```js
const before = lastWork.get(key) ?? Promise.resolve();
const mine = before.then(work, work);
lastWork.set(key, mine);
```

Each gift has its own queue, so 71 does not wait for 72. The `work, work` matters: the next one comes on whether the one before did well **or failed**.

The printing is inside the queue too. That is why there is one label.

## Repairs that only look right

- **Read again just before writing.** The gap gets smaller, and both still fit through it.
- **A queue for each sender.** Two payments wait for each other. The payment and the packing, which are the trouble, do not.
- **`before.then(work)`.** On the day when the paper runs out, that gift's queue stays broken: every later event fails with the printer's old error.
- **"Somebody is at work on this gift", so leave the event out.** With a `200` the sender believes us and never comes again.

## And with two servers?

This queue lives in the memory of one program. As soon as two copies run, the rule must move into the store: write a single field instead of the whole gift, or write only "if nobody has changed it since I read it".

## What to tell the customer

"Both messages came in, and one wrote over the other. That happened only when they came within the same blink. We have compared our gifts with the payment page's list, and labels for the four are printed."

## How to see it sooner

For each record that two systems may change, write one test: both at once, then look whether both facts are there.

[[code-tabs]]
