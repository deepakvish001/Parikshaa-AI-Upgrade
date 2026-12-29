## The idea

A cache is easy to write and easy to get wrong, because it answers a question that nobody asked aloud: **how old may the truth be?** Here there are two answers. For a board, a minute does not matter. And when billing is down, a menu from ten minutes ago is far better than a black board, as long as it does not pretend to be new.

So keep four things for each outlet: the last good menu, the time it came, the time until which billing is left alone, and the question that is under way.

## Step by step

**1. Only a good answer touches the menu and its time.** On a failure, change `restUntil` and nothing else. Whoever sets the time again on a failure, to stop the questions, has made an old menu young, and the 30 minutes never end.

**2. One question for all.** Forty boards find the same old menu in the same moment. The first one starts the question and leaves its promise on the shelf; the others wait for that promise:

```js
kept.asking ??= ask(outlet, kept).finally(() => (kept.asking = null));
```

Between looking at `asking` and setting it there is no `await`, so nobody can come in between. The promise must be put away afterwards, also after a failure, or no board will ever ask again.

**3. Rest after a failure.** Without it, every request during a failure becomes a question to a system that is trying to stand up. With it, billing hears from us four times a minute for each outlet, and the boards answer from memory at once.

**4. Decide once, at the end.** After asking or not asking, there is one place that looks at the age: too old is `502`, otherwise the menu, with `old` when it is over a minute. Success, rest and failure need no branches of their own.

**5. The limits belong to the good side.** 60 seconds is still fresh and 30 minutes is still shown, so the comparison is `>`.

## Common mistakes

- Keeping the failure, or a notice page, as if it were a menu.
- One rest for all outlets: a fault in Indore turns Bhopal's board old.
- Marking the time when the question was sent and not when the answer came.

## What to tell the customer

"Prices on the boards may be up to a minute behind. If billing is down, the boards go on for half an hour and tell us so. Is half an hour right for you?" That number is a decision of theirs, not of ours.

## The whole solution

[[code-tabs]]
