## The idea

A signature says **who** wrote a message. It does not say when, nor how often it may be used. A message that was saved stays signed for ever. So the sender puts the time under the signature, and we accept only what was sent a moment ago. The saved message of December then dies after five minutes. Nobody can write a new time on it, for the signature covers the time as well.

Why five minutes and not five seconds? The network is slow at times, and no two clocks agree. For the same reason a time slightly ahead of ours is fine.

## Step by step

**1. Sign what they sign.** The header's text as it came, a dot, the raw body:

```js
createHmac("sha256", secret).update(`${time}.`).update(body)
```

Do not turn the time into a date and back: `+05:30` and `Z` name the same moment with other letters.

**2. Signature first, then the time.** Before that, the time is only what a stranger wrote.

**3. Ask in the right direction.** `Date.parse("soon")` is `NaN`, and every comparison with `NaN` is false. So `if (age > FIVE_MINUTES) refuse` lets it **in**. `if (!(age <= FIVE_MINUTES)) refuse` keeps it out.

**4. The time of sending, not of paying.** After a night without our server, `paidAt` is hours old and the message is still fresh and right.

## Common mistakes

- Checking only the past. A message with a time of next year would be good all year long.
- Rounding to whole minutes first: 5 minutes and 59 seconds become 5.

## What to tell the customer

"The same message cannot be used again later. January and February of B-204 must be corrected by hand; here is the list of payments with an id that came twice."

## The whole solution

[[code-tabs]]
