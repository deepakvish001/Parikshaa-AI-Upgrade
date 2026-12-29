## What we saw

Twelve packed orders, 501 to 512. After one press `GET /courier/day` shows:

```
taken: 501 502 503 504 505   511 512
```

Not a random seven: one whole block of five is missing, 506 to 510. Blocks of five smell of pages.

## What to ask next

The loop asks for page 1, works on it, asks for page 2. Each step alone is right. So what does the list look like when page 2 is asked for?

| | page 1 | page 2 | page 3 |
|---|---|---|---|
| at the start | 501 to 505 | 506 to 510 | 511, 512 |
| after five are `sent` | 506 to 510 | 511, 512 | |

The list holds **packed** orders only. Our own work takes five of them away, all others move up, and 506 to 510 slide onto page 1, which we have already read. Nobody skipped them; they moved behind our back.

On a quiet day there is one page. That is why it "goes well".

## The repair

Read first, work afterwards. While we turn the pages, nothing changes:

```js
const orders = await everyPackedOrder();
for (const { no, pin } of orders) …
```

Marking stays inside the loop, straight after each parcel. If the line breaks at the eighth, seven are marked.

Another right way: go from the last page to the first. What leaves the last page moves nothing before it.

## Repairs that only look right

- **Ten on a page.** Twelve orders again leave a gap, only further on.
- **Always read page 1 until it is empty.** A good thought, until the courier refuses all five on it. They stay, page 1 never changes, and everything behind them waits.
- **Press again by itself until nothing goes.** The parcels go, and the courier is asked three times for the same house in Leh.
- **Collect and mark all at the end.** If the line breaks in between, taken parcels are unmarked and go a second time.

## What to tell the customer

"The list became shorter while we were reading it, so one page was jumped over. Now we read it to the end first. One press is enough, also with 250."

## How to see it sooner

Whenever a loop turns pages, ask: does the body change what the list is chosen by? And test with three pages, not one.

[[code-tabs]]
