Write the short note an agent leaves for the person who takes over its job.

The agent gave up on a student's order and wrote only "Please take over." Meena had to ask everything again. Meanwhile the bed, which was only on hold, was lost.

**Write `handover(goal, question, trace, now, room)`.** `trace` holds the agent's calls in order. All times are `HH:MM` of today, `now` too.

- A call that worked: `{"tool": "hold_item", "ok": True, "say": "Bed B-12 held", "until": "17:00"}`. `until` is `None` if the thing does not run out.
- A refused call: `{"tool": "book_van", "ok": False, "why": "no van before 18:00"}`.

**Return a list of lines, in this order:**

1. `WANTS <goal>` and `ASK <question>`.
2. `UNTIL <until> <say>` for each thing that runs out **after** `now`, the earliest first. Equal times stay in the order of the trace.
3. `OVER <until> <say>` for each thing that has run out, at `now` or before, in the order of the trace.
4. `NO <tool>: <why>` for what was refused. The same tool and `why` make one line, with the count if it is more than one: `NO book_van: no van before 18:00 (x3)`. Do not count a refusal if the same tool worked **later** in the trace. The order is that of the first counted refusal.
5. `DONE <say>` for each call that worked and does not run out, in the order of the trace.

The note has `room` characters, and each line costs its length plus 1. The lines of 1 and 2 are always there, even if too long. Then take the lines of 3, 4 and 5 in order: add a line if it still fits, otherwise skip it and look at the next. If `k` lines were skipped, end with `+ <k> more in the log`, which costs nothing.
