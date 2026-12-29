## The idea

The records are fine; the question is typed by a person in a hurry, from what another person says aloud. A search for a front office brings **both sides to one form** before it compares, and it never answers with an empty page: it says what happened and what that means.

## Step by step

**1. One form for numbers.** Small letters, no spaces, no `-`, on the card and in the question:

```js
const squeeze = (text) => text.toLowerCase().replace(/[\s-]/g, "");
```

The card itself is not changed. Leena reads to the customer what the workshop has written.

**2. Names are another kind of text.** In `Anne-Marie` the `-` belongs to the name, so names are compared with what was typed, only in small letters.

**3. The empty question.** `"".includes` is the quiet trap: every text contains the empty text. A single `-` becomes empty after `squeeze`, and the whole customer list would be on the screen, in front of a stranger. So the test comes after the squeezing.

**4. Count, sort, then cut.** First all that fit, then the newest first, then twenty. If you cut first, the page says `Found: 20.` and leaves out the visit of last week.

**5. "Not found" is not "never came".** The car may have been here this morning, after the sync. The time of the last sync is what lets Leena ask one more question before she opens a second file.

**6. What was typed goes back into the page** twice, in the field and in the sentence. Both go through `esc`, and the names from the workshops too: nobody has promised that they hold no `<`.

## Common mistakes

- Only the question is squeezed, and `mh-15-cd-1203` stays hidden.
- The compared text is shown, so the customer hears `mh15ab1203`.
- A search with no top limit: fine with 40 cards, slow with 40,000.

## What to tell the customer

"It finds a car however the workshop has written it, and it tells you how fresh the list is."

## The whole solution

[[code-tabs]]
