## The idea

A sender has three questions after each try: did it arrive, **can it still arrive**, and when do I stop? A gate that restarts answers `503` or not at all; the same message may work in a second. A gate that says `400` has read the message and does not want it; the tenth copy will not please it better.

## Step by step

**1. The body once, the signature each time.** The event does not change, so its text is made one time. The time is that of the try, so it stands inside `tryOnce`, and with it the signature. A signature made once is 1,000 ms old at the second try, and the gate throws it out as a replay.

**2. A limit for waiting.** `fetch` alone waits for minutes on a server that says nothing. `AbortSignal.timeout(300)` ends it. The end and a broken connection both come as an error, and both mean "no answer".

**3. No following.** By default `fetch` follows a `302`, turns the `POST` into a `GET`, gets some page with `200`, and we would write "delivered". `redirect: "manual"` shows the `302` itself.

**4. Growing waits, and an end.** 1, 4 and 16 seconds give a restarting system room. Three waits, four tries: the end is asked before the pause, so nobody waits after the last one.

**5. The same id on every try.** "No answer" does not mean "not received". The gate may have worked and its answer was lost. With `X-Event-Id` it can see that it has this one already.

## Common mistakes

- `if (!answer.ok) retry`: it hammers on a `400`.
- Forgetting the event after giving up. Here the caller gets the state and the last status; at work it goes to a list that a person looks at.

## What to tell the customer

"If your gate is away for less than 20 seconds, nobody notices. After that, we show you which passes did not arrive, and why."

## The whole solution

[[code-tabs]]
