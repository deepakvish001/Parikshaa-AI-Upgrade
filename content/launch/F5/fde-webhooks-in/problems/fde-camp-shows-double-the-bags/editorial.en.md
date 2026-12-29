## The idea

The lab cannot know whether we got an event if our answer was lost on the way. It has two choices: send again and risk a double, or stay silent and risk a loss. Every careful system sends again. So **the double is our work**, not a fault of theirs: the same event twice must leave the same result as once.

The `id` tells which event it is. We write down each one that has counted.

## Step by step

**1. Look at the event first.** A bad one is refused before anything is written, so its `id` stays free for the mended one.

**2. Know it or count it.**

```js
if (!book.seen.includes(id)) { /* add, remember, write */ }
```

**3. One write for both facts.** The new total and the `id` go into the file together. If they were written one after the other, a crash between the two would leave a bag counted and not remembered, or remembered and not counted.

**4. The same answer for a repeat.** The lab only wants to hear "yes, I have it". A `409` would be true and useless: the lab reads it as a failure and tries a third time.

## Common mistakes

- **A `Set` in memory.** It works until the next deploy. Repeats often come just after a restart, since the restart is what broke the line.
- **Comparing camp and bags.** Two boxes of 12 are not a repeat.
- **Comparing the whole event.** `try` is different each time.
- `seen` grows for ever. At a real customer, keep the time beside each id and drop those older than the lab's last try; ask them how many days that is.

## The whole solution

[[code-tabs]]
