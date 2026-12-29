## The idea

An approval flow has one danger that everybody sees (the wrong person says yes) and two that show up only later: a yes that was given for **another amount**, and an order that goes out **twice**. The code is short if as little as possible is stored and the rest is worked out.

## Step by step

**1. The turn is worked out, not stored.**

```js
const turnOf = (r) => (r.state === "waiting" ? stepsFor(r.rupees)[r.yes.length] : null);
```

The amount gives the steps, the number of yeses gives the place. When the amount changes, `r.yes = []` is all there is to do, and the turn is right by itself.

**2. One rule about people, used twice.** Has the role, did not ask, has not said yes yet. If `/waiting` had a copy of its own, Farid would find a request on his list and then get `403`.

**3. State first, then the slow call.** JavaScript runs one piece of code at a time, until an `await`. So the order is:

```js
r.state = "approved";       // the second click now gets 409
await order(r);
```

If you write the state only after the answer of the office, two clicks both pass the check, and the steel comes twice.

**4. `/send` has the same danger,** and here the state does not change before the call. So `order` notes that this request is on its way, and a second call during that time does nothing.

**5. A closed office is no failed approval.** The people have said yes; that stays true. The request keeps `approved`, everybody sees it, and one click later sends it. To answer `500` here would make the director say yes again.

## Common mistakes

- `rupees < 50000`. "Up to 50,000" includes 50,000; ask the customer if the brief leaves it open.
- To check the role and forget the person. Farid is manager and accounts. For cement worth 62,000 he alone would be enough.
- To let the old yeses stand when the amount grows from 40,000 to 4,00,000. It is the oldest trick in the trade.

## What to say at the end

What if the office takes the order and its answer gets lost? Then we do not know. I would ask the office for a search by our request number before I build an automatic second try.

[[code-tabs]]
