**Write a class `Hedger` that gets the height of the tide for fishing boats, and asks a second server when the first is slow or fails.**

The program makes one `Hedger(port)` for all questions; many can be open at once. It calls:

- `ask(name)`: a boat has a new question.
- `ring(name)`: `delay` ms have passed since `ask(name)`. This call **always** comes, once, even if the question is over.
- `answer(name, copy, height)`: copy 1 or 2 has answered. `height` is a whole number, or `None` if this copy failed. **0 is a good answer.**

You act through `port`:

- `port.send(name, copy)` sends copy 1 to the first server, or copy 2 to the second.
- `port.cancel(name, copy)` stops a copy.
- `port.finish(name, height)` tells the boat the height, or `None` if there is none.

**Rules for each question**

1. Send copy 1 at once.
2. Send copy 2 when `ring` comes and copy 1 has not answered. If copy 1 fails before that, send copy 2 at that moment, without waiting for `ring`. Never send a copy twice.
3. The first good answer wins. If the other copy (1 or 2) was sent and has not answered, cancel it first; then finish. Cancel nothing else.
4. If one copy fails while the other is still out, wait for the other. When both have failed, finish with `None`.
5. Finish each question exactly once. After that ignore all its calls.

**The same moment.** The program then calls `answer` for copy 1 first, then `answer` for copy 2, then `ring`. A cancel stops only answers of later moments: if both copies answer well at the same moment, copy 1 wins, copy 2 is cancelled, and its answer still reaches you.

**In Java, C++ and JavaScript.**

- Java: `height` is an `Integer`; `None` is `null`, in `answer` and in `port.finish(name, null)`.
- C++: `height` is an `optional<int>`; `None` is `nullopt`, in `answer` and in `port.finish(name, nullopt)`. A height of 0 is a good answer, so test `height` itself, not `*height`.
- JavaScript: `None` is `null`. A height of 0 is a good answer, so compare with `height === null`, not `!height`.
- C++: keep `Port& port` as a reference, as the constructor gets it. A copy would be another object.
