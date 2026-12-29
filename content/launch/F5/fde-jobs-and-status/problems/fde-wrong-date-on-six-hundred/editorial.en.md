## The idea

Cancelling is a **request to the worker**, not a deed of the route. The route cannot stop the loop; it can only leave a word that the loop reads at its next safe place. Between that word and the end lies some time, and this time needs a name of its own: `stopping`. Whoever writes `cancelled` at once tells the customer a number of prints that is wrong a second later.

## Step by step

**1. Who owns the state?** While a job waits, nobody works on it, and the route may end it. From `working` on it belongs to the loop. The route only changes `working` to `stopping`.

**2. Look at the word between two prints.** After `await print(photo)` the print is out and counted; the next has not begun:

```js
if (job.state === "stopping") break;
```

**3. Let the facts decide the last state.** Was everything printed? Then it is `done`, even if somebody pressed Stop during the last print: the customer has the whole order and pays for it. Else it is `cancelled`.

**4. `break`, not `return`.** `return` leaves `work()` with `busy` still `true`. The wrong job is stopped, and so is the lab: no later job ever starts.

**5. Pressing twice is normal.** An excited person presses three times. The second press gets the same answer, not an error.

## Common mistakes

- Setting `cancelled` in the route while the loop writes `done` at the end over it: next morning the bill is for 600.
- Taking the waiting job out of the list. Then its address says `404`, and nobody knows that it was cancelled.

## What to tell the customer

"You can stop an order at any time. At most one more print comes out, and the job shows how many you pay for."

## The whole solution

[[code-tabs]]
