## The idea

A screen that asks another system has four states, not one: asking, some, none, failed. "None" and "failed" look alike to a developer, an empty table both times. To the person who reads the screen they are opposite: one says "send the owner home", the other says "you do not know, so call".

## Step by step

**1. One function that sets everything.** `show` writes the sentence, fills or empties the table and shows or hides the button, each time. No state can keep a rest of the one before it: no old rows under an error, no button while we ask.

**2. Say that you are asking, before you ask.** The first line of `ask` shows `Asking the workshops…`. On a quick line nobody sees it. On a slow one it is the difference from a blank screen.

**3. `fetch` does not fail on a 502.** It only throws when no answer came. So the status is looked at by hand:

```js
if (!answer.ok) throw new Error(`The server answered ${answer.status}`);
```

**4. A 200 may be a lie too.** The sign-in page comes with status 200 and is HTML. `answer.json()` throws on it, and the same `catch` receives it.

**5. The words are for the reader.** `ECONNREFUSED 10.2.0.7` helps nobody in the lobby and tells strangers about the network. It goes to the console; the screen says what to do.

**6. `textContent` for names.** An owner called `Rao <& Sons>` is shown as written.

## Common mistakes

- `cars ?? []`: the error body has no `cars`, so a broken line becomes "No car is ready yet." This was Monday.
- Rows are added without emptying the table, and each click doubles the list.
- The first load has a waiting text, the click on `Ask again` has none, so people click five times.

## What to tell the customer

"The screen will now tell you when it does not know. Then you call the workshop, and nobody is sent home by a broken line."

## The whole solution

[[code-tabs]]
