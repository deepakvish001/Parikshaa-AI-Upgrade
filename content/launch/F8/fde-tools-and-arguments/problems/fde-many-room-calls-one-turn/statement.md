The model often asks for several tools in one turn, and each takes about two seconds. The helper ran them one by one, and guests waited twelve seconds. Then a colleague ran all of them together. On Saturday "move the guest out of 204" and "send the cleaners to 204" ran at the same time, and the cleaners stood in front of a sleeping guest.

**Write `plan_batches(tools, calls, limit)`.** Return a list of batches, each a list of call IDs. The calls of one batch run together; the next batch starts when all of them are done.

`calls` are dicts with `"id"`, `"tool"` and `"args"`. `tools` tells for each tool name what it `"reads"` and `"writes"`: two lists of pairs `[kind, argument]`. For example `["room", "to_room"]` means: the room whose number stands in `args["to_room"]`. If that argument is missing or `None`, or the pair is `["room", None]`, the tool touches **all** things of this kind.

Two calls **clash** if they touch the same thing and at least one of them writes it. Two reads never clash. "All rooms" is the same thing as every single room.

Take the calls in their order. Each call goes into the **earliest** batch that

- comes after every batch that holds an earlier call with which it clashes, and
- has fewer than `limit` calls so far.

If there is no such batch, open a new one at the end. Within a batch the IDs stand in the order of the calls.
