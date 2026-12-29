## The idea

You stand between two systems, and each of them can fail to answer, repeat itself or come late. Two thoughts carry the whole hour:

- **An error is not a no.** A broken line tells you nothing about what happened at the other end.
- **Do not send events, make two states equal.** Keep what is and what the shop knows. Whatever goes wrong, the next sync sees the difference.

## Step by step

**1. The translation.** Two small functions, tried with one example each. Work in paise and grams as whole numbers: `Math.round(Number("449.50") * 100)`, and `Math.ceil(grams / 500) / 2` for the half kilos.

**2. Book, and if in doubt look.** `place(order)` is used by the first call and by the sync alike. If a booking was tried before, it begins with the search:

| Search | What we do |
|---|---|
| `200` | Booked, take the `awb` |
| `404` | Surely nothing there: book |
| anything else | Leave it waiting |

The third line is the one that is forgotten. "Search failed" treated as "not found" sends the twelfth double parcel.

**3. News by its own time.** Not the order of arrival counts, but `at`. Compare `Date.parse(at)`: as text, `04:50Z` is smaller than `10:15+05:30`, though it is five minutes later. An unknown code must not move the time forward either, or it would shut out good news that is still on its way.

**4. Tell until told.** `tell(order)` compares `state` with `told` and writes `told` only when the shop has answered `200`. If the shop was away for three changes, it gets one call with the present state. The buyer never reads old news.

**5. One turn for each order.** Shop, courier and sync can touch the same order at the same moment.

```js
const inTurn = (o, work) => (o.turn = o.turn.then(() => work(o)));
```

The second call of the shop finds the order in the map, waits for its turn, sees that the state is no longer `new`, and answers. No lock for each case, one rule for all.

## Common mistakes

- `500` to the courier because the shop is down. The courier then sends the same news again and again, and at some time switches us off.
- To try the booking three times in a loop with `catch`. With a courier that books and then breaks, that is three parcels.
- To write `told` before the call.

## What to say at the end

What I left out on purpose: memory is lost at a restart, so the orders belong into a file or a database before the first real day. And I would ask the courier if `ref` could be made unique on their side; that would make half of this code needless.

[[code-tabs]]
