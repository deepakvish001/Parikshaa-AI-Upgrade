For every event of type 3, find how many jars the packer puts in it and how much weight stays unused.

The shelf starts empty. Then `q` events happen:

- `1 w`: a jar of weight `w` is put on the shelf.
- `2 w`: one jar of weight `w` is taken off (at least one exists).
- `3 c`: an empty crate that can hold total weight `c` arrives.

For a crate, **again and again she takes the heaviest jar on the shelf that still fits, and puts it in**, until no jar left on the shelf fits.

A type 3 event is only a question: after it all jars are still on the shelf.

Write the function `packCrates(events)` (in Python and C: `pack_crates`). **Answer every type 3 event in order: the number of jars and the unused weight.**
