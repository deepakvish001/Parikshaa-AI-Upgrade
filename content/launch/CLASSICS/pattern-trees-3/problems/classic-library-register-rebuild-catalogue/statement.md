The school library keeps its book codes as a **search tree**. Every card has one code. All codes on its left side are smaller than it, and all codes on its right side are larger.

The chart of the tree is torn. Only the register is left. It was written like this: note the card, then everything on its left side in the same way, then everything on its right side.

The librarian now needs the **closing list**: first everything on the left side of a card, then everything on its right side, and only then the card itself.

**Print the closing list of the search tree that gives this register.** If no search tree can give it, the register was copied wrongly: print `-1`.

Write the function `rebuildShelf` (in Python and C: `rebuild_shelf`) that returns the closing list, or an empty list when there is no such tree.
