From the pre-order listing of a binary search tree, print its post-order listing. In a **search tree**, all codes on a card's left side are smaller than it, and all codes on its right side are larger.

The register was written like this: note the card, then everything on its left side in the same way, then everything on its right side.

The **closing list** is: first everything on the left side of a card, then everything on its right side, and only then the card itself.

**Print the closing list of the search tree that gives this register.** If no search tree can give it, print `-1`.

Write the function `rebuildShelf` (in Python and C: `rebuild_shelf`) that returns the closing list, or an empty list when there is no such tree.
