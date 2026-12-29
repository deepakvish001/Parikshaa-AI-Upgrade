Write the system note for one marriage hall from the usual facts and the hall's own record.

One helpdesk program answers for many halls. Kalyan Mahal complains: "Your helper says that music may play till 22:00. That is the usual rule. We never said it."

**Write `note_for(hall_id, halls, usual, order)`.** `halls` holds each hall's own record, always with a `name`. `usual` holds facts true for most halls. `order` lists the facts for guests. The note has these lines, joined by `\n`:

1. `You answer for <name>.` with the hall's own `name`.
2. For each fact in `order`, in that order, a line `- <fact>: <value>`.
   - If the hall's own record has the fact, its value counts, even `0`, `False` or `None`. Otherwise the value in `usual` counts, if there is one.
   - `True` is written `yes`, `False` is written `no`, everything else as `str` writes it.
3. A fact whose value is `None` (the office has **not decided**), or that stands in neither place, gets no such line. If there are such facts, the last line is `Not known: <facts>. Say that the office will call.` with these facts in the order of `order`, joined by a comma and a space.

Facts that are not in `order` never enter the note.

**Return the note as one text**, or `None` if `hall_id` is not in `halls`.
