A honey cooperative keeps filled jars on a shelf. The shelf starts empty. Then `q` events happen, one by one:

- `1 w`: a jar of weight `w` is put on the shelf.
- `2 w`: one jar of weight `w` is taken off the shelf (there is at least one).
- `3 c`: an empty crate that can hold total weight `c` arrives, and the packer wants to know what she would put in it.

The packer has one fixed habit. **Again and again she takes the heaviest jar on the shelf that still fits in the crate, and puts it in.** She stops when no jar left on the shelf fits.

For every event of type 3, **find how many jars go into the crate and how much weight stays unused.** This is only a question: after it, all the jars are still on the shelf.

Write the function `packCrates(events)` (in Python and C: `pack_crates`) that answers every event of type 3 in order.
