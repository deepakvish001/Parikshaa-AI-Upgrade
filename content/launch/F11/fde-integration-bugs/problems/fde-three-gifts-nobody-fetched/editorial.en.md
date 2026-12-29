## What we saw

We book the three orders of the day. Three times `200`, three times `booked`. Then `GET /orders`:

```
G-1041  booked  VAN-1
G-1042  booked  null
G-1043  booked  null
```

A booked parcel without a slip. So the server does know that something is missing, and tells nobody.

## What to ask next

What did the courier really say? For Leh: `422 {"error": "No van goes to 194101"}`. For G-1043 the line broke. Two failures, and both get lost in one small function:

- `catch { return {}; }` turns a broken line into an empty object. The error is gone, with its reason.
- `fetch` throws only when there was **no answer**. A `422` or `500` is an answer for it, so the code reads the JSON, finds no `slip` in it, and goes on.

After that, `slip = null` fits nicely, and the order is `booked` in any case.

## The repair

Three ends, three paths. The function that asks says which one it was:

```js
if (answer.status === 201) return { slip: (await answer.json()).slip };
if (answer.status === 422) return { refused: (await answer.json()).error };
throw new Error(`the courier answered ${answer.status}`);
```

The one that books changes the order **only** when there is a slip. It catches the error too, but it does something with it: a line in the log for us, a `502` for Rafiq. Catching was never the fault; keeping silent was.

## Repairs that only look right

- **Only take away the `catch`.** A broken line now shows. Leh is still green, because no error is thrown there.
- **One sentence for everything.** "The courier did not answer" makes Rafiq press again and again for a town where no van goes.
- **Write `booked`, then ask.** If the asking fails, the order stays booked, and the next press asks nobody.

## What to tell the customer

"Three bookings failed and our page called them done. Now it turns green only with a slip number. These three are packed again in your list: two can be booked now, for Leh you need another courier."

## How to see it sooner

Look for impossible pairs in the data: `booked` without a slip is one query, and it could run each evening. And read every `catch` in a new project with one question: who hears of it?

[[code-tabs]]
