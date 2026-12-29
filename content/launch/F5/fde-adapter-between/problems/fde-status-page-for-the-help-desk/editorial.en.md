## The idea

The most expensive minutes of a failure are those in which three teams phone each other. A health page is worth having only if it **names the side**. For that, each system gets a word of its own, found without regard to the other one, and the page must stay standing while everything around it falls.

## Step by step

**1. One function for one system, which never throws.** All ways to fail end in a word:

```js
const answer = await fetch(`${url}/ping`, { signal: AbortSignal.timeout(PING_MS) });
const body = await answer.json();
```

The signal also covers `answer.json()`, so an answer that starts and never ends is late as well. When the time is over, the error's name is `TimeoutError`. A broken line and a page that is not JSON also land in `catch`, under other names.

**2. Believe the content, not only the status.** A system can answer `200` and say `"ready": false`. Its web server is running, its database is not.

**3. Both at once.** `Promise.all` is safe here because `stateOf` does not reject. One after the other, two late systems would take twice the time, and the page would itself look late.

**4. Two questions, two routes.** "Can a counter sell?" is `/health`. "Is this process stuck?" is `/alive`. If the watchman asked `/health`, a failure at the food court would restart our healthy adapter again and again, and booking would stop too.

## Common mistakes

- `Promise.all` over bare `fetch` calls: the first error hides the other side.
- A `200` with `"ok": false`: monitoring tools look at the status alone.
- Putting `err.message` into the answer. It may hold the name of a machine inside.

## The whole solution

[[code-tabs]]
