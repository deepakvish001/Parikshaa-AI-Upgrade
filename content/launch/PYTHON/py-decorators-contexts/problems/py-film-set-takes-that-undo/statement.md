Write a context manager that undoes every change to a `dict` when its block fails. Takes can be nested.

`props` is a `dict`: each prop box name maps to a list of items.

**Write the class `Take`, used as `with Take(props, name, soft, log):`.**

- If the block ends normally, the changes stay. Append `keep <name>` to `log`.
- If an exception leaves the block, make `props` exactly what it was when the block began: same boxes, same items in the same order. Append `undo <name>`.
- Change the **same** `dict` object; the program keeps using it.
- A `soft` take then swallows the exception, so the outer take goes on. A hard take (`soft` is False) lets it pass outwards.
- Undoing an outer take also undoes what finished inner takes had kept.

The program runs steps that put an item in a box, drop a whole box, look at a box, or shout `cut` (raises an exception). If an exception gets out of every take, it prints `lost`, and goes on with the next step that is outside all takes.
