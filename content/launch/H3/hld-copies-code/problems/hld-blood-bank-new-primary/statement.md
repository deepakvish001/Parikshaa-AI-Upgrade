**Write a class `Group` that keeps the logs of a blood bank's servers, promotes a new primary after a crash, and lists the lost writes.**

The program makes one `Group(names)`. All servers are up with empty logs, and `names[0]` is the primary. The first primary has **term** 1; each promotion, even of an old primary, gives the next term. Each write keeps the term of the primary that took it.

- `write(item)`: the primary adds `item` to the end of its log. Return `True`, or `False` when there is no primary.
- `copy(name, n)`: the server compares its log with the primary's. It keeps the common beginning, drops everything after it, then takes the primary's next `n` writes (or all, if fewer). Return the dropped items in log order.
- `crash(name)`: the server goes down; its log stays. If it was the primary, promote; else return `None`.
- `back(name)`: the server is up again with the log it had; nothing is dropped yet. If there is no primary, promote; else return `None`.
- `log()`: return the items in the primary's log, in order; `[]` when there is no primary.

**To promote**, pick the server with the most advanced log, among those that are up:

1. The larger term of the last write wins. An empty log has term 0.
2. If equal, the longer log.
3. If still equal, the server earlier in `names`.

Return `(winner, lost)`. `lost` is the list of items, in log order, that the log of the last primary, up or down, has after the beginning it shares with the winner's log. If no server is up, there is no primary: return `(None, [])`. No log changes in a promotion.

**In Java, C++ and JavaScript.**

- Java and C++: `crash` and `back` return a `Promotion` with `winner` and `lost`, or `null` (Java) or `nullopt` (C++) when nobody was promoted. If no server is up, the `winner` is `null` or `nullopt` and `lost` is empty.
- JavaScript: `crash` and `back` return an array `[winner, lost]`, or `null` when nobody was promoted. If no server is up, return `[null, []]`.
