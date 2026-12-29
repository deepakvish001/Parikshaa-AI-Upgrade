## What we saw

The report names the moment, so we make that moment happen: open a payment, restart the server, send the event.

```
POST /checkout          201  {"session": "0b6f…"}
        restart
POST /payments/events   404  {"error": "No such payment"}
```

Without the restart the same three lines end with `200` and an order.

## What to ask next

A restart takes away whatever lives in memory alone. So we do not look for a wrong line. We make a list: **what does this program remember, and where?**

| It remembers | Where | After an update |
|---|---|---|
| the orders | a file | still there |
| who has opened a payment, and what for | `new Map()` | gone: the eleven buyers |
| the last number given | `let last = 500` | 500 again: the second 501 |

Two complaints, one reason. And there is a third thing in the same map that nobody has complained of yet: **which payments are done**. If the page repeats an old event after an update, it hears `404`.

## The repair

Both get a box of their own, and each change is written at once:

```js
const sessions = box("sessions-kept.json", []);
const last = box("last-number-kept.json", 500);
```

The number goes into the session too, so the repeated event finds its order.

## Repairs that only look right

- **Highest number in the list plus one.** It needs no second box. But Noor withdraws 502, we update, and the next buyer gets 502.
- **Throw the session away when it is paid.** Tidy, and then the page's second event is unknown.
- **Write the session only at checkout.** After an update a paid one looks open, and the second event makes a second order.
- **Save everything when the program is stopped** (`SIGTERM`). That helps with updates. A power cut sends no signal.

And "we update only at night" makes the hole smaller. The buyers in it have paid all the same.

## What to tell the customer

"Eleven buyers paid between two versions, and our shop had forgotten what they wanted. The payment page has a list of these eleven; we write to each today. The later 501 gets a new number."

## How to see it sooner

Put one restart into the middle of your most important test, between "opened" and "paid". In a review, stop at every `new Map()` and `let` at the top of a file and ask: may this be lost?

[[code-tabs]]
