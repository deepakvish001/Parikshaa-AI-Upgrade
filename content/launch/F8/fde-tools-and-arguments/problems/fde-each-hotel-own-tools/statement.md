A hotel group runs one helper for all its hotels, with one catalog of tools. The hill hotel has no spa. The city hotel switched `bill.refund` off on Monday at noon, but a chat that had begun at eleven still paid a refund at one: the model remembered the tool from the start of the chat.

**Write the class `ToolGate`.**

- `ToolGate(catalog)`: `catalog` is a list of `{"name": ..., "needs": [...]}`. `needs` holds the rights that a person must have for the tool.
- `change(hotel, on, off)`: from now on this hotel has these two lists, and its old ones are gone. Before the first `change` a hotel has no tools.
- `offer(hotel, rights)`: returns the sorted names of the tools that a person with these rights may use in this hotel **now**. Only these are shown to the model.
- `call(hotel, rights, name)`: returns `"run"` if this person may use the tool in this hotel **now**, else `"not_available"`. A tool that does not exist gets the same word, so that nobody can find out what other hotels have.

A person may use a tool when all three are true:

1. An entry of `on` fits the name.
2. **No** entry of `off` fits the name. `off` is stronger than `on`.
3. The person has **every** right in `needs`.

An entry is a tool's full name, or a group such as `bill.*`, which fits all names that begin with `bill.` (with the dot), or a lone `*`, which fits every name. An entry may name a tool that is not in the catalog; it does nothing.
