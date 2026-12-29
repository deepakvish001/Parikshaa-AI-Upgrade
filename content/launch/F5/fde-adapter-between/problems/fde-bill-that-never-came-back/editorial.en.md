## The idea

A time limit ends **our waiting**, not **their work**. The request has already gone, and billing may finish it a second later. So after a timeout there are three states and not two: billed, not billed, not known. A program that turns "not known" into "failed" makes the counter press again, and that is how one tray becomes two bills.

The rest follows: say honestly what is not known, and offer a cheap way to find out. Asking is safe as often as you like; ordering is not.

## Step by step

**1. The limit covers the whole answer.** An answer has two parts, the head and the body, and `fetch` is done when the head is here. One signal for both:

```js
const answer = await fetch(url, { ...options, signal: AbortSignal.timeout(BILL_MS) });
return { status: answer.status, body: await answer.json() };
```

If you stop a timer of your own right after `fetch`, an answer that stops in the middle freezes the counter again.

**2. A clear no is not a "not known".** With `409` billing has read the order and refused it. The counter may offer something else at once. A `500` or a broken line says nothing of the kind: perhaps the bill was written before the fall.

**3. The question by our own number.** `ref` is made by the counter before anything is sent, so we can ask for it even though we never learned the bill's number. Write it with `encodeURIComponent`, or `C7&118` asks for `C7`, and the counter hears `not billed` about a bill that exists.

**4. The question can be slow too.** It goes the same way, through the same function, with the same limit.

## Common mistakes

- Trying again by oneself after a timeout. That is right only where the other side knows a repeat when it sees one.
- `504` with "Order failed": short, and wrong half of the time.

## What to tell the customer

"The screen now says after a few seconds that it does not know, and one button asks again. If billing would accept each `ref` only once, we could repeat by ourselves: please put that on their list."

## The whole solution

[[code-tabs]]
