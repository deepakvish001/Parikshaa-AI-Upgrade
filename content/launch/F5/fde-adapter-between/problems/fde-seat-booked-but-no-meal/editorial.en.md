## The idea

Inside one database, "both or neither" is a transaction. Between two companies there is none. What is left is a **chain of steps, each with a way back**: do the first, do the second, and if the second does not happen, undo the first. People call it a saga. Three questions make it safe:

1. In which order? The step that can be undone goes first.
2. Did the second step really fail, or did only its answer get lost?
3. And if the way back is blocked too? Then a person must hear of it.

## Step by step

**1. Give every call one kind of result.** `call` never throws; a broken line is the status `0`. So the story of the sale can be read from top to bottom, without a `try` around each line.

**2. Name what became of the meal.** There are four endings and not two: a bill, finished, no bill, not known. `orderMeal` finds out which, and only then does the route decide.

```js
const found = await call(`${BILLING_URL}/bills?ref=${encodeURIComponent(ref)}`);
if (found.status !== 200) return "not known";
```

After a `500` or a broken line we look instead of ordering again. Looking is free; a second order may be a second meal.

**3. "Not known" is not "no".** If looking fails too, a bill may exist. Giving the seat back would make a family with a paid meal and no chair, which is exactly what happened at Diwali. So the seat stays, the answer is `202`, "accepted, not finished", and the case goes to the list.

**4. Undoing can fail like anything else.** Hence a second try. There `404` is good news: the first `DELETE` did its work and only the answer was lost. Whoever counts it as a failure sends the staff to look for a seat that is free.

**5. The list before the answer.** Wait for `addToMendList` before you answer. If the program stops in between, a list that was never written helps nobody.

## Common mistakes

- `if (!billed.ok) await giveBack()`: right for `409`, wrong for a lost answer.
- An empty `catch {}` around the way back. Those are the eleven seats.
- Billing first: then there is something that cannot be undone, and the seat may be gone.

## What to tell the customer

"In a bad hour a few sales will wait for a person, and the list says which ones and why. If billing could cancel a bill, the list would become shorter still."

## The whole solution

[[code-tabs]]
