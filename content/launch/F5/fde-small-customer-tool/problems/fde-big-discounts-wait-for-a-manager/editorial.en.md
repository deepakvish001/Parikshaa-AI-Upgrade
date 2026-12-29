## The idea

An approval is worth something only if four things are true: the right person gave it, for exactly what she saw, once, and one can read later who it was. The table with two buttons gives none of them. All four live in the `POST`.

## Step by step

**1. The gate before the list and the decisions.** One function on `/held` asks who is there. The page leaves out the buttons for one's own bills, out of courtesy. Anybody can send the request by hand, so `decidable` asks again.

**2. What was seen travels with the click.** The hidden field carries the discount on the page. If the front office has changed it since, the numbers differ, and the manager looks again. She approves 15%, not "whatever B-31 is now".

**3. Take it, then send it.** Billing needs 60 ms, and in that time a second manager would find the bill held. So the state changes **before** the first `await`:

```js
updateBill(bill.id, { state: "sending", decidedBy: person.id });
await sendToBilling(bill);
```

From `getBill` to `updateBill` nothing waits, so no other request can come between. The second manager gets `409` with the name of the first. A reject at the same moment runs into the same wall.

**4. Give it back if it fails.** With billing down the bill has to be held again. A bill that stays in `sending` is on no list, and the customer waits at the counter.

**5. A no needs a reason.** Leena has to tell the customer something. A reason of spaces is none.

## Common mistakes

- `approved` is written after the sending, with nothing before it: the check is right, and 60 ms too early.
- `approved` is written before the sending and never taken back.
- The page hides the button, the route does not ask, and a manager approves his own discount.

## What it does not cover

If the server stops while a bill is `sending`, nobody knows whether billing has it. At the next start, list those bills and ask billing about each. With several copies of the server, "held → sending" must be one conditional update in the database.

## What to tell the customer

"Two managers can press at the same moment. One decides, the other reads who it was."

## The whole solution

[[code-tabs]]
