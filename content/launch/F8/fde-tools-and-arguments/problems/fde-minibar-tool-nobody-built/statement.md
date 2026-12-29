On Friday evening a guest asked the hotel's chat helper about the minibar. The model called `check_minibar`. No such tool exists, the program stopped with an error, and the guest saw an empty screen. The same reply also asked for a taxi, and that never came.

**Write `answer_turn(tools, calls)`.** `tools` is a dict from a tool's name to its function, which takes one dict of arguments. `calls` is what the model asked for in one turn: dicts with `"id"`, `"tool"` and `"args"`. Return one dict for each call, in order.

If the name is in the table, run the tool and return `{"id": ..., "ok": True, "result": ...}`.

If it is not, run **nothing** for this call, and go on with the next one. Return `{"id": ..., "ok": False, "error": "unknown_tool", "did_you_mean": ..., "tools": [...]}`:

- `"tools"` holds all names of the table, sorted;
- `"did_you_mean"` is the tool whose name is the same if you ignore capital letters, spaces, `-`, `_` and `.` in both names. If there is none, it is `None`.

A tool that only looks like the asked one is named, never run: the model must decide. The program prints your answers and which tools really ran.
