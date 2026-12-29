**Write `async function retry(task, tries, sleep, base)`**, which tries a payment again after pauses that double each time.

- Call `task()`. It may return a promise that resolves or rejects, or it may **throw at once**.
- On success resolve to its value.
- If the error has `fatal` equal to `true`, reject with that error at once.
- If this was attempt number `tries`, reject with the error of this last attempt.
- Otherwise `await sleep(ms)` and try again. The first pause is `base` ms, the next `2 * base`, then `4 * base`, and so on.

The program around your function is written for you. Its `sleep` only records the number; nothing really waits.
