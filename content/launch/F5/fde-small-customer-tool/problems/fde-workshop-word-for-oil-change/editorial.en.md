## The idea

A mapping is the part of an integration that changes for ever, and the people who know the answer sit at the customer. So it belongs on a page, not in our code. But a wrong mapping makes wrong bills all night long. The page has to be hard to misuse: **nothing changes that Sunil did not change**, and nothing is saved by halves.

## Step by step

**1. The select that lies.** `WASH` stands on an item that billing withdrew. If the select offers only active items, the browser has nothing to select and shows the first option. Sunil changes another code, clicks Save, and the form sends an empty wash as well: he is refused for something he never touched, and on a kinder server the item would be gone. So the item that stands there is always offered:

```js
const offered = items.filter((item) => item.active || item.id === saved);
```

**2. Judge the changes, not the form.** The form sends every code each time. Only those that differ from what is saved are looked at. Without this, one withdrawn item would block every other change.

**3. All or nothing.** The changes go into a copy. It is written only when all of it is good.

**4. A refusal keeps the work.** The page after a `422` is drawn from what was sent. If it were drawn from the saved mapping, Sunil would choose five items again because of one slip.

**5. Two people, one form.** The page of ten o'clock holds all codes as they stood at ten. Saved at eleven, it would quietly take back what a colleague did at half past ten. The version in the hidden field shows that the page is old. Here the page is drawn from the saved mapping: he must see what has changed.

**6. The server checks again.** A select in the page is an offer. A request can hold any text.

## Common mistakes

- The version is compared as a number with a text: `"7" !== 7` is always true.
- A code such as `TYRE 15"` goes into `name="…"` without `esc` and is cut at the quote.
- `200` with a message for a refusal: a script would take it for saved.

## What to tell the customer

"New codes stand at the top. If somebody else has saved before you, the page tells you; nothing is overwritten."

## The whole solution

[[code-tabs]]
