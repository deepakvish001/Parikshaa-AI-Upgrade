## The idea

Whatever is shared by many customers can be used up by one. It is called the **noisy neighbour**: a message line, a queue, a database. A limit for the whole install protects the message company and nobody else. A limit **for each tenant** is what lets Tulip Heights sleep through a wedding at Lotus Park.

## Step by step

**1. A count for each society, with its minute.**

```js
if (counts.get(society)?.minute !== minute) counts.set(society, { minute, used: 0 });
```

No timer empties the counts. The first message of a new minute sees an old minute and begins again. The key is the society: with the guard as key, ten guards would have ten limits.

**2. Take first, then send.** Node runs one piece of code at a time, and changes over only at an `await`. So looking and adding without an `await` between them is one step. With `sendAll` in the middle, all taps of those 30 ms see the same free place.

**3. Give back what was not used.** If the line fails, the same count object gets its messages back. Should a new minute have begun meanwhile, the old object is simply forgotten, and the new minute gets no gift.

**4. An answer that helps.** `retry-after` tells the app when to try again. `400` for what never fits: with `429` the app would try for ever.

## Common mistakes

- **Raising the common limit after the wedding.** The next wedding is bigger.
- **Counting refused requests.** An app that tries again quickly then locks its own society out.

## At the customer

The sum of all plans may be larger than the line itself. Say it before you sell the next society. And counts in memory hold for one process: with two servers they belong in a shared store.

[[code-tabs]]
