**Write the class `ToolGate`: it decides which tools a chat helper may use in each hotel right now.**

One helper serves a whole hotel group. A hotel switched `bill.refund` off at noon, but a chat that had begun before still paid a refund at one.

- `ToolGate(catalog)`: `catalog` is a list of `{"name": ..., "needs": [...]}`. `needs` holds the rights that a person must have for the tool.
- `change(hotel, on, off)`: from now on this hotel has these two lists instead of its old ones. Before the first `change` a hotel has no tools.
- `offer(hotel, rights)`: **returns the sorted names of the tools** that a person with these rights may use in this hotel **now**.
- `call(hotel, rights, name)`: **returns `"run"`** if this person may use the tool in this hotel **now**, **else `"not_available"`**, also for a tool that does not exist.

A person may use a tool when all three are true:

1. An entry of `on` fits the name.
2. **No** entry of `off` fits the name. `off` is stronger than `on`.
3. The person has **every** right in `needs`.

An entry is one of these:

- a tool's full name; it may be missing in the catalog, then it does nothing;
- a group such as `bill.*`, which fits all names that begin with `bill.` (with the dot);
- a lone `*`, which fits every name.
