The waiting room of a veterinary clinic has places for `c` animals. When the morning starts, `s` animals are already inside. During the morning exactly `a` animals **arrive** and exactly `d` animals are **called in** to the doctor. These `a + d` events happen one at a time. An arrival adds one animal to the room, and a call removes one.

The number of animals in the room is never below `0` and never above `c`.

The register only writes the word `IN` or `OUT` for each event, so a **morning** is such a sequence of `a` words `IN` and `d` words `OUT`. A morning is **hectic** if at some moment the room was completely empty, and at some moment it was completely full. The moment before the first event counts too, and the two moments may come in either order.

**Count the hectic mornings, modulo `1000000007`.**

Write the function `countMornings(c, s, a, d)` (in Python and C: `count_mornings`).
