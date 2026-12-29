**Write the classes `Room` and `Copier`**, so that a plan of a building can be copied together with everything it leads to.

A plan is made of parts that point to other parts. The interface `Part` is given:

- `label()` returns the word on the plan; `rename(name)` changes the name.
- `links()` returns a new list of the parts it points to, in order.
- `link(part)` adds a pointer to another part, or to itself.
- `blank()` returns a new part of the same class with the same name and settings, but without links.

`Room(name)`: its label is its name. It may have any number of links, also two to the same part; `link` adds at the end. The program has another part, `Lift`, which holds only one link and has a setting of its own. `Copier` must work with it too.

`Copier()` has one method, `copy(part)`. It returns a copy of the part **and of everything that can be reached from it** over links:

- The copy has the same shape: same labels, same links in the same order. Where two old parts point to one part, their copies point to one copy. A circle stays a circle.
- No copied part is, or points to, an old part. The old parts do not change.
- Different parts may have the same label.
- A copier remembers: a part it has already copied, in this call or an earlier one, keeps its one copy. Changes made since then are not copied again. Another `Copier` makes copies of its own.

A chain may be 1400 parts long, so the depth of your calls must not grow with it.
