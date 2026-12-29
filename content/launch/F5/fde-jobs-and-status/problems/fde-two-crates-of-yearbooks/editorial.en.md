## The idea

The app does nothing wrong. When no answer comes it cannot know whether the order was lost on the way in or the answer on the way out, so it must ask again. It is our side that has to notice: "this one I know". For that we need a name for the order that is the same each time. The photographer gives it to us: studio **and** order number.

A repeat gets the job that is there already. The app is content, and the machine does not move.

## Step by step

**1. Four cases, one question each.** Do I know this order? Has its last job failed? Are the details the same? The order of the questions matters: a failed job is asked about first, for nothing useful was printed, and the photographer may have mended the pages.

**2. Same number, other details: say no.** Printing would be a guess, and so would the quiet answer "you have it already". `409` with the address of the old job lets a person look.

**3. Look and write in one step.** The book takes 30 ms to read. Two equal orders that arrive together both read "nothing there", and both add a job. So the look and the write of one order wait for those of the order before:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

Only the book waits here. The printing is started, not awaited, or one yearbook would hold up all the others.

## Common mistakes

- Comparing the order number alone: studio Lens's order 112 gets the job of studio Tarang, and is never printed.
- Glueing the two into one text: another studio with another number can give the same text. Compare the fields one by one.
- Treating copies and pages as part of the name: then a changed order is simply printed as well.

## What to tell the customer

"An order that the app sends five times is printed once. If a photographer changes an order that is already printing, the app says so instead of printing both. The bill of the second crate should be taken back."

## The whole solution

[[code-tabs]]
