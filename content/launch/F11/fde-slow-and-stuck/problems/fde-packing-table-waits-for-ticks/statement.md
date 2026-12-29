Repair `tick_off`, which ticks a guest in the family's list for each envelope packed, so that it reads the list only once.

**What the customer saw.** "With 100 guests the tick comes at once. For the Rathore wedding, with 3,000 guests, we waited eight seconds for one tick at the end." The ticks themselves are right. The list is a sheet on the family's own server.

**`tick_off(sheet, events)` should** work through the events in order.

- `sheet.count` is the number of guests. `sheet.row(i)` reads row `i` (from `0`) from their server: a dict with `name` and `town`.
- An event `{"in": {"name": ..., "town": ...}}` is an envelope that goes into the box. Tick the **first row from the top, not ticked now, with the same name and the same town**. `same(a, b)` compares two such dicts, capitals or small letters; it is right. Two guests may have the same name and town: then two envelopes come.
- An event `{"out": i}` takes the envelope of row `i` out of the box again. The row was ticked and is now open again.
- **Limit:** read each row of the sheet at most **once**, `count` reads in all.
- There can be 12,000 guests and as many envelopes, so a slow search in your own memory will not do either.

**Return a dict**: `rows`, for each `in` event the number of the row it ticked, or `None` when no open row suits; and `open`, the numbers of all rows without a tick at the end, from the top.

The program around it plays the sheet and counts the reads. When there are too many, it prints `stopped` and the reason.
