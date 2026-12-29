## The idea

The page has three jobs that are easy to mix up: **translate** three ways of saying "I am well" into one yes or no, **remember** (how often failed, since when), and **ask seldom**. Keep them in three places and each is a few lines.

## Step by step

**1. One yes or no for each firm.** The table becomes three small functions. The gauge answers `200` also when its status is `"fail"`, and the board's server is alive even if the board itself has been silent for an hour. So look at the content every time.

**2. One wrapper for all that can break.**

```js
const well = (check) => check().catch(() => false);
```

With this, `Promise.all` never rejects, and the three results arrive together.

**3. Memory with two numbers.** For each system keep the failed asks in a row and `since`. A good ask sets the row to 0. `works` is `failures < 2`. Only if `works` is different from before does `since` move; otherwise "since 9:30" would creep along with the clock, and nobody could tell the firm when it began.

**4. Share the asking, not only the answer.** The usual cache writes its result when the answers are there. In the 50 milliseconds before that, 40 screens find it empty, and all 40 ask. Therefore the time and the **promise** are kept as soon as the asking begins:

```js
if (now() - askedAt >= 30_000) {
  askedAt = now();
  asking = askAll(askedAt);
}
await asking;
```

**5. The page is another view.** `GET /` uses the same function as `/status`. If it asked on its own, the firms would be asked twice as often, and the two could show different things.

## Common mistakes

- A timer that asks every 30 seconds for ever, at night too, when nobody looks. For this customer, asking when somebody looks is enough.
- To show the first failure. Mobile networks at a highway lose an answer now and then; after a week of false alarms nobody reads the page.
- To write `ECONNRESET` on a screen in a cabin. The attendant needs "Take cash or UPI."

## What to say at the end

The price of "two in a row" is that a real failure shows up to 30 seconds later, and only when somebody looks. Say it aloud and let the customer choose.

[[code-tabs]]
