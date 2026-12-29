Pass one customer request between agents until one answers it, or a person must take over.

Two agents of a tour operator, called desks, sent the same family back and forth all day, and each asked for the passport country again.

**Write `handle(desks, start, request, most)`.** The paper that goes from desk to desk is `{"request": request, "facts": {}, "notes": []}`. It goes to the desk `start` first. `desks.ask(name, paper)` returns one of these:

- `{"answer": text}`: finished. **Return** `{"answer": text, "by": name}`.
- `{"to": other, "facts": {...}, "note": text}`: this desk hands the request on.

At a hand over, first bring the paper up to date:

- Put the new facts in. A new value replaces the old one, but `None` **never touches the paper**.
- Add `{"by": name, "note": text}` to the notes.

Then check, in this order, whether a person must take over:

1. `"no such desk"`: `other` is not in `desks.names`.
2. `"going round"`: `other` had this paper before, and the facts are now exactly the same as when `other` **handed it on** the last time, with its own new facts already in.
3. `"too many"`: `most` hand overs were already made.

If one is true, **return** `{"person": the reason, "paper": the paper}`. Otherwise the desk `other` gets the paper.
