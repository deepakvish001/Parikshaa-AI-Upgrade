## The idea

The time stamp leaves a gap: for five minutes a copied message is as good as the first. A **nonce**, a number used once, closes it. We write down each one and refuse it the second time. The two belong together. Without the nonce, there are five minutes of copies. Without the time, we would have to remember every nonce for ever. With both, a nonce may be forgotten as soon as its message is too old anyway.

## Step by step

**1. Signature first.** If a stranger's nonce were written down, he could send the nonces of others in advance, and the real messages would get `409`. He could also fill our file.

**2. Look and write as one step.** Reading takes 20 ms, writing 20 more. 60 copies in one moment would all read a list without the nonce. So each message waits for the promise of the one before it. The `catch` keeps one failure from stopping all that follow.

**3. How long to keep it.** Not five minutes from now, but five minutes **from the time in the message**:

```js
const goodUntil = Date.parse(req.get("X-Pay-Time")) + FIVE_MINUTES;
```

A message with a time 4 minutes ahead of us is good for 9 minutes. If its nonce were dropped after 5, a copy would print a second pass in the sixth.

**4. Cleaning without a timer.** Each accepted message throws out what is over while it writes the list anyway.

## Common mistakes

- A `Set` in memory: after each deploy, the last five minutes can be sent again.
- Refusing a second pass for the same flat. People do buy two; only the nonce tells a copy from a purchase.

## What to tell the customer

"60 copies now give one pass. The sender of the copies is still unknown, so please ask the collector who can read their messages on the way."

## The whole solution

[[code-tabs]]
