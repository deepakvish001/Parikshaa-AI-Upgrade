**Write the classes `Tagged`, `Numbered`, `Short`, `Skipping` and `LogPlan`**, so that a list of steps becomes a log in which the first step of the list works on the text first.

The interface `Log` is given. It has one method, `write(text)`, which returns nothing. Each of the first four classes is a `Log` in front of another `Log`, called `next`:

- `Tagged(next, tag)` writes `tag:text` to `next`: for the tag `shop` and the text `open` this is `shop:open`.
- `Numbered(next)` writes `1.text` to `next` for its first text, `2.text` for its second, and so on. Every `Numbered` counts for itself, and counts only the texts that reach it.
- `Short(next, limit)` writes the first `limit` characters of the text; a shorter text stays whole.
- `Skipping(next, word)` writes the text unchanged, but writes nothing when the text it got contains `word` anywhere.

A **step** takes the next log and returns a new log in front of it. In Java it is the given interface `Step` with `Log around(Log next)`, elsewhere a plain function.

`LogPlan()` starts empty:

- `add(step)` puts a step at the end of the plan.
- `build(screen)` returns a log that ends in the log `screen`. A text written to it goes through the steps **in the order in which they were added**. An empty plan gives `screen` itself.

`build` may be called many times, also after more steps. Each call uses the plan of that moment and calls each step once, so its log has new numbers. Logs built earlier do not change.

The program also adds a step of its own, `Twice`, which writes each text two times.
