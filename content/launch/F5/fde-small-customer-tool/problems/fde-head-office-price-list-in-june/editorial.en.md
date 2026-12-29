## The idea

A preview is a promise: **what you see is what will happen**. Drawing the table is the easy part. The work is to keep the promise at the click, which comes minutes later, may come twice, and may come after somebody else has changed a price.

## Step by step

**1. Keep the plan on the server.** `POST /import` works out what would change and keeps it with an id. The confirm carries the id alone. If it read the sheet a second time, it would work out a new plan that nobody has seen.

**2. Four groups.** New, changed, same, refused. The refused lines matter most: head office learns of them now, not from a customer. A name that differs is a change too; the table shows it, though both prices are equal.

**3. Remember what it was compared with.** Each writing makes a new version of the prices. The preview keeps the version it was made from. If the present one is another, "price now" in the table is perhaps no longer true. We refuse all of it: half an import is harder to explain than none.

**4. Done comes before stale.** Our own import made a new version. A second click would look stale and frighten Nandini with a `409`, though all went well. So the question "is it imported already?" comes first.

**5. To look and to write is one step.** `writePrices` takes 50 ms. In this time a second confirm would find "not imported" and the old version. A chain of promises lets each confirm begin only when the one before has ended:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

This also settles two different previews: the first is written, the second finds a new version. The correction by hand goes through the same chain, or it could slip in while an import is being written.

## Common mistakes

- The rows travel through hidden fields of the page, and what comes back is believed.
- `imported = true` is set before writing: if the writing fails, the page says "Imported" and no price has changed.
- The rows that are the same are written too, and the log says that 400 prices changed today.

## What to tell the customer

"Look at the column with both prices before you click. If somebody changes a price while you are looking, the import stops and tells you."

## The whole solution

[[code-tabs]]
