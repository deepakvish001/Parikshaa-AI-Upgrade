**Write `answer_turn(tools, calls)`: answer every tool call of one turn, even when the model asks for a tool that does not exist.**

A hotel's model called `check_minibar`, which nobody had built. The program stopped, and the taxi asked for in the same turn never came.

- `tools` is a dict from a tool's name to its function, which takes one dict of arguments.
- `calls` is a list of dicts with `"id"`, `"tool"` and `"args"`.

**Return one dict for each call, in order.**

If the name is in the table, run the tool and give `{"id": ..., "ok": True, "result": ...}`.

If it is not, run **nothing** for this call and give `{"id": ..., "ok": False, "error": "unknown_tool", "did_you_mean": ..., "tools": [...]}`:

- `"tools"` holds all names of the table, sorted;
- `"did_you_mean"` is the tool whose name is the same if you ignore capital letters, spaces, `-`, `_` and `.` in both names, or `None`. Such a tool is only named, never run.

The program prints your answers and which tools really ran.
