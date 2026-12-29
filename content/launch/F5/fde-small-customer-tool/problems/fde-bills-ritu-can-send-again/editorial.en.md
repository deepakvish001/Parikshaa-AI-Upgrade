## The idea

The best support call is the one that is not made. For that, the page has to do two things: say **what the reader can do** about each failure, and offer a button that is safe to press, twice too. A person who sees nothing happen presses again. That is not a mistake of the person.

## Step by step

**1. Advice, not codes.** `NO_GST` tells Ritu nothing. "Add it to the customer" does. A code that has no advice yet is still named, so that support knows it at once.

**2. A form with POST, never a link.** A link is opened by previews, by the Back button and by programs that look ahead. Something that makes a bill must not hang on that.

**3. Answer with 303.** The browser then opens the list with a GET. A reload shows the list again and sends no card.

**4. The message comes from the card.** The address holds only the card's id, and the page looks up how it stands. So it is true after a reload, and nobody can write words of their own into a link.

**5. One card, one sending.** The status `failed` stays until billing has answered, 60 ms later, so a second click finds it `failed` too. A `Map` remembers which cards are on the way, and the second click waits for the same promise:

```js
if (!onTheWay.has(id)) onTheWay.set(id, retry(card).finally(() => onTheWay.delete(id)));
await onTheWay.get(id);
```

Between `has` and `set` there is no `await`, so nobody can come between.

**6. Old pages.** Her colleague has the page of nine o'clock open, with a button for a card that went at ten. The server looks at the card's state, not at what the page believed.

## Common mistakes

- The button is switched off by a script, and the server trusts it.
- `sent` is written before billing has answered, so a refused card leaves the list and nobody ever bills it.
- `tries` grows only on failure, and support cannot match it with billing's log.

## What it does not cover

With two copies of our server, or a crash between billing's answer and our note, the `Map` does not help. Then billing itself must know a card that comes twice: ask them for a key that they compare.

## The whole solution

[[code-tabs]]
