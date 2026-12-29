List every weight of a nested model once, count the trainable values, and list the names in the saved file.

The starter gives two classes:

- `Sheet` is an array; here it only has `shape`, a tuple. The shape `()` is a single number.
- `Part` has `frozen` (`True` or `False`) and three dicts, in the order things were added: `weights` (name to `Sheet`, changed by training), `notes` (name to `Sheet`, only remembered, like a running mean) and `inner` (name to `Part`).

**Walk order:** a part's own weights, then its own notes, then each inner part in turn, with everything inside it. A full name joins the names on the way with dots, such as `encoder.first.bias`. The root has no name.

The **same object** may hang at several places (one `Sheet` under two names, or one `Part` inside two others). It is then one set of numbers. Two different sheets with the same shape are still two.

**Write `take_stock(root)`.** It returns three things:

1. a list of pairs `(name, count)`: every **weight sheet once**, under the first full name the walk meets, with its number of values, in walk order;
2. how many values are **learning**. A frozen part freezes every weight inside it, at any depth. A sheet at several places is frozen if at least one of them is frozen;
3. a list of the full names in the saved file: **every** full name of every weight and note, in walk order. A shared sheet appears under each of its names.
