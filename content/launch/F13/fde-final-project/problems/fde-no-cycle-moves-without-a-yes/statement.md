Run an agent that proposes moving cycles between stands, and write a move only after a person said yes to exactly that. **Write `run_agent(planner, board, person, today)`.**

This is step 5 of 7. Every morning some stands hold too many cycles and others none. Farid, who runs the van, says yes or no to each move. Steps 1 to 3 are ready in the starter and have filled the board. The program plays the agent's model, Farid and the board.

`planner.next(results)` gives the agent's next move; `results` is the list of the results so far. Call it at most **8** times. The moves:

- `{"do": "say", "text": ...}`: the agent is finished. Return `{"status": "done", "text": text, "results": results}` with that `text`.
- `{"do": "look", "stand": ...}`: the result is `{"card": ...}` with what `board.read(stand)` gives, `None` for no card.
- `{"do": "move", "from": a, "to": b, "cycles": n}`: see below.
- any other `do`: the result is `{"error": "unknown"}`.

Every move except `say` adds one result. If the 8th move is not `say`, return `{"status": "stopped", "text": None, "results": results}`.

**A move of cycles.** Read both cards and check in this order; the first fault is the result, and Farid is not asked:

1. `{"error": "bad"}`: a stand has no card, `a` and `b` are the same, or `n` is not a whole number from 1 up (models also send `"4"` or `None`).
2. `{"error": "not allowed"}`: `b` is not `open`, has no `valid_till`, or its `valid_till` is before `today`. Cycles may always leave a stand.
3. `{"error": "limit"}`: `a` has fewer than `n` cycles, or `b` would have more than its `allowed`.
4. `{"error": "refused"}`: Farid has already said no to the same `a`, `b` and `n` in this run.

**Then ask Farid** with both lines, stand, cycles before and cycles after: `person.ask([[a, 20, 14], [b, 5, 11]])` gives `True` or `False`.

- A no gives the result `{"error": "refused"}`.
- After a yes, read both cards again, for other people change cards meanwhile. If **anything** on one of them has changed, its `version` too, write nothing: the result is `{"error": "stale"}`, and the agent may propose the same again later.
- Otherwise write the new `cycles` of `a`, then of `b`, with `board.write(stand, {"cycles": ...}, version)`. The result is `{"ok": lines}` with the lines that Farid saw. A write with the right version always works here.
