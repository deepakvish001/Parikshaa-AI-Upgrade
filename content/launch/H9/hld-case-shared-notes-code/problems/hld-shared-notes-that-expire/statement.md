**Write a class `Notes` that keeps the notes students share from a computer lab, and lets each one expire on time.** Many students paste the same output, so after a sweep equal texts must be stored only once.

The texts lie on a **shelf**, which the program gives you: `Notes(shelf)`.

- `shelf.put(text)` stores a text and returns its number, a new one each time, even for a text that is already there.
- `shelf.get(number)` returns the text, or `None` if it was dropped.
- `shelf.drop(number)` throws the text away.

`now` is in seconds and never goes back. A note is **live** from its `add` until its end time comes or its views are used up, whichever is first. At the end time itself it is no longer live.

- `add(now, name, text, life, views)` makes a live note that ends at `now + life` and may be opened `views` times; `views` 0 means no limit. Return `True`. If a live note has this name, change nothing and return `False`. The name of a note that is no longer live is free again.
- `open(now, name)` returns the text of the live note with this name and uses up one of its views. The last allowed view still returns the text. If there is no such live note, return `None`.
- `keep(now, name, life)` gives the live note a new end, `now + life`, sooner or later than the old one. Its views stay as they are. Return `True`, or `False` if there is no such live note.
- `sweep(now)` cleans the shelf and returns nothing. After it, the shelf holds the text of every live note exactly once, and no other text.

Between sweeps the shelf may hold extra texts, and you may drop an unused text early. But `add`, `open` and `keep` must never treat a note that is over as live. Views and end belong to a note, not to its text: two notes with equal texts do not touch each other.

Sweeps come often, so try not to look at every note in each one. This is only advice.

**In Java, C++ and JavaScript.**

- Where the statement has `None`, Java and JavaScript have `null`, and C++ has `nullopt`: in C++ `open` and `shelf.get` return an `optional<string>`.
- `shelf` is a `Shelf`, the class written out in the program; in C++ you get a `Shelf&`.
- C++: keep `Shelf& shelf` as a reference, as the constructor gets it. A copy would be another object.
