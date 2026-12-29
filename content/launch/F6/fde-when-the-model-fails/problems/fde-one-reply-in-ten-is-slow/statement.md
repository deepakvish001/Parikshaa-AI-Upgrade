The bag chat's model answers most questions in about 700 milliseconds, but one in ten takes 6 seconds, and nobody can say which. Asking the same question again at that moment mostly gives a quick reply. So the airline wants a **second copy** of a slow question: whichever answers first wins. Finance agrees, if there are not many copies. The claims desk has one worry: some calls open a claim, and two claims for one bag are a mess.

**Write the class `Hedger`.** The program makes one object, `Hedger(after, share)`, and calls `ask(line, deadline, writes)` for one question after another. Return the text, or `None` if there is no answer. All times are milliseconds since the question began:

- `line.now()`: the time.
- `line.start()`: sends one copy of the question and returns its number, 1 or 2.
- `line.wait(until)`: waits for the next reply of a running copy. It returns `{"copy": number, "ok": ..., "text": ...}`, or `None` if no reply came up to and including the time `until`. A copy that has replied is over.
- `line.cancel(copy)`: stops a running copy.

The rules:

1. Start the first copy at once. There are never more than two copies.
2. The second copy starts at the time `after`, if no reply has come by then. If the first copy **fails** earlier, the second starts at once. But it starts only if it is allowed (rule 3) and the time is before `deadline`.
3. A second copy is allowed only if `writes` is `False`, **and** if the budget allows it: `100 * (second copies so far + 1)` is at most `share * (questions so far)`. Count over the whole life of the object, and this question counts too. With a `share` of 10, the first second copy can come at question 10.
4. The first reply with `ok` true wins. Cancel the other copy if it is still running, and return the text at once.
5. A failed reply decides nothing while the other copy is running. When no copy is running and none may start, return `None`.
6. A reply exactly at `deadline` still counts. If there is none by then, cancel every running copy, the lower number first, and return `None`.
