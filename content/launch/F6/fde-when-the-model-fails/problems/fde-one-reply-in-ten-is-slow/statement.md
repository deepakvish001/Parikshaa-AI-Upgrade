Send a second copy of a slow question to the model, take whichever good reply comes first, and keep the number of copies small.

An airline's bag chat is mostly quick, but one reply in ten takes 6 seconds. Asked again, the model is mostly quick. Copies cost money, and some calls open a claim, which must never happen twice.

**Write the class `Hedger`.** The program makes one object, `Hedger(after, share)`, and calls `ask(line, deadline, writes)` for one question after another. All times are milliseconds since the question began:

- `line.now()`: the time.
- `line.start()`: sends one copy and returns its number, 1 or 2.
- `line.wait(until)`: waits for the next reply of a running copy. It returns `{"copy": number, "ok": ..., "text": ...}`, or `None` if none came up to and including `until`. A copy that has replied is over.
- `line.cancel(copy)`: stops a running copy.

Rules:

1. Start the first copy at once. There are never more than two.
2. Start the second at the time `after` if no reply has come by then, or at once if the first **fails** earlier. It must be allowed (rule 3), and the time must be before `deadline`.
3. It is allowed only if `writes` is `False` **and** `100 * (second copies so far + 1)` is at most `share * (questions so far)`. Count over the whole life of the object: this question too, and also those with `writes`. With a `share` of 10, the first second copy can come at question 10.
4. The first reply with `ok` true wins. Cancel the other copy if it still runs.
5. After a failed reply, wait for the other copy if it runs. When no copy runs and none may start, there is no answer.
6. A reply exactly at `deadline` counts. If there is none by then, cancel every running copy, the lower number first.

**Return the winning text, or `None`, as soon as it is certain.**
