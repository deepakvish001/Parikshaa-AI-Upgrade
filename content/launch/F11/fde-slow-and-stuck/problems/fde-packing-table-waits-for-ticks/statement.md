A printer of wedding cards also writes the guests' names on the envelopes. At the packing table a camera reads each envelope, and our program ticks that guest in the family's list. The list is a sheet on the family's own server.

**What the customer saw.** "With 100 guests the tick comes at once. For the Rathore wedding, with 3,000 guests, the first envelopes went well, and at the end we waited eight seconds for one tick. Six people stood at the table and looked at the screen." Lakshmi, who runs the table, says that the ticks themselves are right.

**`tick_off(sheet, events)` should** work through the events in order.

- `sheet.count` is the number of guests. `sheet.row(i)` reads row `i` (from `0`) from their server: a dict with `name` and `town`.
- An event `{"in": {"name": ..., "town": ...}}` is an envelope that goes into the box. It belongs to the **first row from the top, not ticked now, with the same name and the same town**. `same(a, b)` compares two such dicts, capitals or small letters; it is right. Tick the row. Two guests may well have the same name and town: then two envelopes come.
- An event `{"out": i}` takes the envelope of row `i` out of the box again, because it is smudged. The row was ticked and is now open again.
- Return a dict: `rows`, for each `in` event the number of the row it ticked, or `None` when no open row suits; and `open`, the numbers of all rows without a tick at the end, from the top.
- **Limit:** read each row of the sheet at most **once**, `count` reads in all.

The program runs and ticks the right rows. **Repair `tick_off` so that it keeps the limit.** The program around it plays the sheet and counts the reads. When there are too many, it prints `stopped` and the reason.

There can be 12,000 guests and as many envelopes, so a slow search in your own memory will not do either.
