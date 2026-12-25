A library groups its stock in a tree of `n` sections. Section `1` is the root, and section `i > 1` sits inside section `parent[i]`. The own shelf of section `i` holds `copies[i]` copies of one title, `title[i]`. The same title may stand on the shelves of many sections.

The stock of a section is everything on its own shelf and on the shelves of all sections below it. Copies of the same title are added up. The **score** of a section is the largest `s` such that at least `s` different titles have at least `s` copies each in its stock.

**Find the score of every section.**

Write the function `sectionScores(n, parent, title, copies)` (in Python and C: `section_scores`) that returns the scores of sections `1, 2, ..., n`.
