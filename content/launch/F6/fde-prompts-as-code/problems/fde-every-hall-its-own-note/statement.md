One helpdesk program answers for many marriage halls. Before each chat the model gets a system note with that hall's facts. Now Kalyan Mahal complains: "Your helper tells our guests that music may play till 22:00. That is the usual rule. We never said it."

The facts come from two places: `usual`, true for most halls, and the hall's own record. A `None` in the hall's own record means that the office has **not decided** or does not want to say; the usual fact must not step in for it.

**Write `note_for(hall_id, halls, usual, order)`.** It returns the note as one text, its lines joined by `\n`:

1. `You answer for <name>.` with the hall's own `name`, which every record has.
2. For each fact in `order`, in that order, a line `- <fact>: <value>`. If the hall's own record has the fact, its value counts, even when it is `0`, `False` or `None`. Otherwise the value in `usual` counts, if there is one. `True` is written `yes`, `False` is written `no`, everything else as `str` writes it.
3. A fact whose value is `None`, or that stands in neither place, gets no such line. If there are such facts, the last line is `Not known: <facts>. Say that the office will call.` with these facts in the order of `order`, joined by a comma and a space.

If `hall_id` is not in `halls`, return `None`: better no note than another hall's facts. Facts that are not in `order` are not for guests, so they never enter the note.
