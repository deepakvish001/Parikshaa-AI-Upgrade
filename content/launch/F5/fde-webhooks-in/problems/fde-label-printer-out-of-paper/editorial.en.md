## The idea

An answer to a webhook says "I have it", not "I have done it". The sender waits a second or a few, and then calls the delivery failed, although our work goes on. It sends again, and the work is done twice. So **take the event, answer, then work**, in a queue that the answer does not wait for. `202` is the status for exactly this: accepted, not finished.

## Step by step

**1. Look, queue, answer.** Checking `bags` is quick and belongs before the answer: after a `202` nobody can hear "that was wrong" any more.

**2. A queue in one variable.** `last` is a promise that ends when all labels so far are done. Each new label is hung on its end:

```js
last = last.then(() => print(bag)).catch(/* say so */);
```

It is shared by all events, so the second event stands behind the first. A loop inside the route would start a second line at the printer, and it refuses that.

**3. The `catch` for each label.** It does two things. The chain goes on after a bad label, and no rejection is left alone. A rejection that nobody handles ends a Node program, and with it the whole queue.

Nobody waits for the promise here, so nobody hears of a failure unless we write it down.

## Common mistakes

- `await` in the route, "because it is only a second". It is a second until the paper is out.
- `bags.forEach((bag) => print(bag))`: all at once, and only the first label comes out.
- The queue lives in memory. If the program stops, labels are lost **although we said `202`**. When that hurts, write the event to a file or a table before you answer, and work from there.

## The whole solution

[[code-tabs]]
