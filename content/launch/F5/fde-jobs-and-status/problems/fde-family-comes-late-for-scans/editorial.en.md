## The idea

Two things were mixed up: the **file**, which is big and may go, and the **record** of the order, which is tiny and stays. As long as the record is there we can tell a late family the truth: `410 Gone`, "it was here, until this day". `404` means "I have never heard of it", and that frightens people.

## Step by step

**1. Count from the right moment.** The record has `orderedAt` and `finishedAt`. A scan that waited five days in the queue would lose five of its seven days if we counted from the order.

**2. Work out the state, do not store it.**

```js
return now() < scan.finishedAt + KEEP ? "done" : "expired";
```

If the night cleaner had to write `expired`, a scan would stay open until the cleaner comes, and for ever on the night the cleaner fails. The clock decides; the cleaner only makes room.

**3. The cleaner removes files and nothing else.** It asks the same function, so both always agree. It skips files that are gone already: then a second run in the same night is harmless and answers with an empty list.

**4. Say the date before it matters.** `keepUntil` is in the answer from the first day, and the message to the family can carry it.

## Common mistakes

- Deleting the order together with the file. The next visit is a `404` again.
- `setTimeout` for seven days in the server: the first restart forgets it.

## What to tell the customer

"Families see until when their pictures lie here, and afterwards a clear sentence instead of a fright. The negatives are still with you, so a new scan is always possible. How many days it should be is one number in the settings."

## The whole solution

[[code-tabs]]
