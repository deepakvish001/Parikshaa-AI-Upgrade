A tour operator for foreign trips has several agents, called desks: planner, visa, flights. A desk can hand a request to another one. On Monday the visa desk needed the travel dates and sent a family to the planner; the planner wanted the visa first and sent them back, 40 times. And every new desk asked for the passport country again, because only a short note was handed over.

**Write `handle(desks, start, request, most)`.** The paper that goes from desk to desk is `{"request": request, "facts": {}, "notes": []}`. It goes to the desk `start` first. `desks.ask(name, paper)` returns one of these:

- `{"answer": text}`: finished. Return `{"answer": text, "by": name}`.
- `{"to": other, "facts": {...}, "note": text}`: this desk hands the request on.

At a hand over, first bring the paper up to date: put the new facts in (a new value replaces the old one, but a value of `None` only means "I do not know" and **never touches the paper**), and add `{"by": name, "note": text}` to the notes. Then look, in this order, whether a person must take over:

1. `"no such desk"`: `other` is not in `desks.names`.
2. `"going round"`: `other` had this paper before, and the facts are now exactly the same as when `other` **handed it on** the last time, with its own new facts already in.
3. `"too many"`: `most` hand overs were already made.

If so, return `{"person": the reason, "paper": the paper}`, so that he need not ask everything again. Otherwise the desk `other` gets the paper.
