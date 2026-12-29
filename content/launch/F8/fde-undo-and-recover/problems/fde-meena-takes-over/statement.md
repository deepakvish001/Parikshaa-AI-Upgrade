At 16:40 the agent gave up on a student's order and wrote to Meena: "Please take over." Nothing else. Meena read sixty lines of trace and called the customer, who had to tell everything again. She tried two things that the agent had tried already. At 17:00 the bed, which was only on hold, went to somebody else.

**Write `handover(goal, question, trace, now, room)`.** It returns the note for Meena's phone, a list of lines.

`trace` holds the agent's calls in order. A call that worked is `{"tool": "hold_item", "ok": True, "say": "Bed B-12 held", "until": "17:00"}`, where `until` is `None` if the thing does not run out. A refused call is `{"tool": "book_van", "ok": False, "why": "no van before 18:00"}`. All times are `HH:MM` of today, `now` too.

Write the lines in this order:

1. `WANTS <goal>` and `ASK <question>`: what the customer wants, and what Meena has to decide.
2. `UNTIL <until> <say>` for each thing that runs out **after** `now`, the earliest first. Equal times stay in the order of the trace.
3. `OVER <until> <say>` for each thing that has run out, at `now` or before, in the order of the trace.
4. `NO <tool>: <why>` for what was refused. The same tool with the same `why` is one line, with the count behind it if it is more than one: `NO book_van: no van before 18:00 (x3)`. Do not count a refusal if the same tool worked **later** in the trace. The order is that of the first counted refusal.
5. `DONE <say>` for each call that worked and does not run out, in the order of the trace.

The note has `room` characters, and each line costs its length plus 1. The lines of 1 and 2 are always there, even if they are too long. Then go through the lines of 3, 4 and 5 in order: add a line if it still fits, otherwise skip it and look at the next one. If lines were skipped, end the note with `+ <k> more in the log`. This last line costs nothing.
