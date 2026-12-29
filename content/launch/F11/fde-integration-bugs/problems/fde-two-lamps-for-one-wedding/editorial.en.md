## What we saw

One request for one lamp to Kochi, where the line breaks once:

```
Try 1: fetch failed                       (our log)
POST /carts/C-88/orders   201  {"cart":"C-88","orders":["W-2"]}
GET  /warehouse/orders    W-1 Brass lamp Kochi,  W-2 Brass lamp Kochi
```

Mr. Kurian pressed once. We called twice. And the first call, the "failed" one, was heard very well: only its **answer** was lost.

## What to ask next

Trying again is right; without it every short break would reach the buyer. The warehouse even has a way to recognise a repeated call: the same `Idempotency-Key` gets the first answer again. We do send one. So why does it not help?

```js
return patiently(async () => {
  … "idempotency-key": randomUUID() …
```

The key is made **inside** the work that is repeated. Each try has a new key, so for the warehouse each try is a new order. The key is there, and says nothing.

## The repair

A key must be older than the first try. But how much older? The shop's page also sends the whole cart again, minutes later. For that second request the key has to be the same as well. So it cannot come from chance at all; it comes from what we order:

```js
orderFromWarehouse({ gift, to }, `${cart}/${place}`)
```

The cart's number and the gift's place in it: the same in every try, today and in ten minutes, and different for two equal lamps.

## Repairs that only look right

- **`randomUUID()` one line higher, before the tries.** Mr. Kurian's evening is repaired. After a `502` the page sends the cart again, and everything that had already gone goes again.
- **The cart's number as the key.** The second gift gets the first one's answer, and is never packed.
- **Gift and town as the key.** A pair of equal lamps becomes one lamp.
- **No second try.** Nothing is doubled, and on bad evenings nobody can buy.

## What to tell the customer

To Mr. Kurian: "You pressed once. Our system ordered twice. Keep the second lamp or send it back at our cost; your money for it is on its way." To the owner: "The same can have happened on every evening with a bad line. The warehouse's list shows equal orders less than a minute apart; we go through it today."

## How to see it sooner

Wherever code tries again, test the case "it was done, but the answer was lost", and count on the **other** side. Our own list had one order all the time.

[[code-tabs]]
