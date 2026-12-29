Count the ways to cut a book into volumes that never get thinner, modulo `1000000007`.

- There are `n` chapters, and chapter `i` has `p[i]` pages.
- Each volume is a block of neighbouring chapters. Chapters stay in order, each in exactly one volume.
- **Each volume must have at least as many pages as the one before.** Equal is fine.
- Two ways are different if some cut is in a different place. The whole book as one volume is one way.

**Return the number of ways modulo `1000000007`.**

Write the function `countSplits(p)` (in Python and C: `count_splits`) that returns this count.
