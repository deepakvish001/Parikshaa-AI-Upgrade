A big model is made of parts, and a part can hold more parts. The starter gives you two small classes:

- `Sheet` is an array inside the model. Here it only has `shape`, a tuple. The shape `()` is a single number.
- `Part` has `frozen` (`True` or `False`) and three dicts from a name to a thing, in the order in which they were added: `weights` (name to `Sheet`: numbers that training changes), `notes` (name to `Sheet`: numbers the part only remembers, like a running mean) and `inner` (name to `Part`).

The walk through a part goes like this: first its own weights, then its own notes, then each inner part in turn, with everything inside it. The full name of a thing joins the names on the way with dots, such as `encoder.first.bias`. The root itself has no name.

The **same object** may hang at several places: one `Sheet` under two names, or one `Part` inside two others. Then it is one set of numbers, not two. Two different sheets with the same shape are still two sheets.

**Write `take_stock(root)`.** It returns three things:

1. a list of pairs `(name, count)`: every **weight sheet once**, under the first full name the walk meets, with the number of values in it, in the order of the walk;
2. how many values are **learning**. A frozen part freezes every weight inside it, at any depth. A sheet that hangs at several places is frozen if at least one of its places is frozen;
3. a list of the full names in the saved file: **every** full name of every weight and every note, in the order of the walk. A shared sheet appears under each of its names.
