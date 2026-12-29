## The idea

A request is a phone call: nobody holds the line for an hour. So the answer to a long job is not the result but a **receipt**. `202 Accepted` says "we have taken it, it is not done", and `Location` says where to ask. Work and answer now live apart, joined only by the job's record.

A longer timeout at the gateway would only move the trouble. The next bigger album, a phone that loses its network or a closed laptop would cut the call again.

## Step by step

**1. Refuse now what can be refused now.** After a `202` the studio goes home. If the order has no photos, they must hear it while they still look at the screen, with a `400`.

**2. Make the record, then start the work, without `await`:**

```js
printAlbum({ album, photos }).then(noteTheSheets, noteTheError);
```

**3. Hear the failure too.** Nobody waits for this promise any more, so nobody else catches its error. In Node a rejected promise without a catcher ends the **whole process**, and with it every other album.

**4. Ask by id.** `GET /jobs/:id` only reads the record. A job that failed is still a good answer to "how is my job": `200` with `"state": "failed"`, not a `500`.

## Common mistakes

- `await` left in front of the print: the `202` comes after an hour.
- One variable for "the job": the second studio wipes out the first.

## What to tell the customer

"The screen now answers at once and shows the state of the album. A studio that sees `working` has no reason to press again." (That they still can is the next thing to mend: the same order sent twice.)

## The whole solution

[[code-tabs]]
