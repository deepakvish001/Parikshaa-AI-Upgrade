**Write a class `Loader` for a college's notice feed that joins many small asks for people's names into few calls to the staff register.**

The program makes one `Loader(fetch, limit)` and calls two methods.

- `ask(key, reply)`: a notice needs the name behind `key`. Call nothing yet; only note it. `reply` is a function that waits for the answer.
- `tick()`: a tick is over. Answer every ask that is waiting now, by calling its `reply(answer)` exactly once.

**The calls.** `fetch(keys)` asks the register. `keys` is a list of 1 to `limit` keys. In one tick each key is fetched once, however many asked for it. Take the keys in the order in which each was first asked among the asks waiting now, and fill each call up to `limit` before you start the next one. If nothing waits, make no call.

**What comes back.** `fetch` returns a list of pairs `(key, name)` in the register's own order, which is not yours. A key the register does not know is missing from the list: its answer is `None`. If the whole call failed, `fetch` returns `None` instead of a list: the answer for each key of that call is the constant `FAILED`. Do not try again. The other calls of the tick are not touched by it.

**The replies.** First make all calls of the tick. Then call the replies, in the order of the asks.

**A reply can call `ask` again**, at once, from inside your `tick()`. Such an ask belongs to the next tick.

Remember no name between ticks: a key asked again in a later tick is fetched again.

**In Java, C++ and JavaScript.**

- Java: call the two functions as `fetch.call(keys)` and `reply.call(answer)`. The constant is `Loader.FAILED`.
- Java and C++: `fetch` returns a list of `Row`, with `row.key()` and `row.name()` in Java, `row.key` and `row.name` in C++. An answer is a string, and `FAILED` is a string that is nobody's name.
- JavaScript: `fetch` returns an array of pairs `[key, name]`.
- `None` is `null` in Java and JavaScript, and `nullopt` in C++: for a failed call and for the answer of an unknown key.
