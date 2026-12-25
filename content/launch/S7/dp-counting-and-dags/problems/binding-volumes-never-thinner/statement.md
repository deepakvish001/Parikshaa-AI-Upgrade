A binder has `n` chapters of a long book, and chapter `i` has `p[i]` pages. He cuts the book into **volumes**. Each volume is a block of neighbouring chapters, the chapters stay in order, and every chapter is in exactly one volume.

For the set to look right on a shelf, **each volume must have at least as many pages as the volume before it**. Equal is fine.

**Count the ways to cut the book, modulo `1000000007`.** Two ways are different if some cut is in a different place. Keeping the whole book as one volume is one way.

Write the function `countSplits(p)` (in Python and C: `count_splits`) that returns this count.
