Work out from a log of entries who holds which tool now, and since which day. **Write `tool_board(tools, log)`.**

A shipyard's tool room has no list, only a log: two men at two terminals type an entry each time a tool moves.

`tools` lists the codes of all tools; at the start all are in the room. Each entry of `log` is a dict with its number `n`, the `day` (a whole number) and `what`:

- `issue`: `tool` goes from the room to the man in `to`.
- `pass`: `tool` goes from the man who has it straight to `to`, out in the yard.
- `return`: `tool` comes back to the room.
- `scrap`: `tool` is broken and is thrown away, out of the room. After that it is nowhere.
- `undo`: entry number `of` was typed by mistake. It counts **as if it had never been written**, for everything that came after it too.

**The rules**

1. The entries can come in any order; the true order is by `n`.
2. The same entry can come twice, with the same `n` and the same content. It counts once.
3. Some entries **cannot be true** at their moment: `issue` or `scrap` of a tool that is not in the room, `pass` or `return` of a tool that nobody holds, or a tool that is not in `tools`. Skip such an entry, and put its number into `odd`.

**Return a dict**: `out`, from tool to `[man, day]`, where `day` is the day of the entry that gave it to this man; `room`, the sorted list of the tools in the room; `odd`, the numbers in rising order.
