**Write `plan_batches(tools, calls, limit)`: put the tool calls of one turn into batches that can run at the same time.**

One by one, a hotel's calls made guests wait. All together, "move the guest out" and "send the cleaners" ran at once, and the cleaners stood in front of a sleeping guest.

The calls of one batch run together; the next batch starts when all of them are done.

- `calls` are dicts with `"id"`, `"tool"` and `"args"`.
- `tools` tells for each tool name what it `"reads"` and `"writes"`: two lists of pairs `[kind, argument]`. `["room", "to_room"]` means the room whose number stands in `args["to_room"]`. If that argument is missing or `None`, or the pair is `["room", None]`, the tool touches **all** things of this kind.

Two calls **clash** if they touch the same thing and at least one of them writes it. "All rooms" is the same thing as every single room.

Take the calls in their order. Each goes into the **earliest** batch that

- comes after every batch that holds an earlier call with which it clashes, and
- has fewer than `limit` calls so far.

If there is no such batch, open a new one at the end.

**Return the list of batches, each a list of call IDs in the order of the calls.**
