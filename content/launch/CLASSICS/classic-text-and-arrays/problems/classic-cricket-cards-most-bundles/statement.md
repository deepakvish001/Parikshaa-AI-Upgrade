The scorer of a cricket club has `n` score cards in a row, each with a run count. He wants the whole row sorted from smallest to largest. To share the work he cuts the row into bundles of neighbouring cards. Each bundle is sorted on its own, and the bundles stay in their places.

**Find the largest number of bundles such that after sorting every bundle the whole row is sorted.** Run counts may repeat. Every card belongs to exactly one bundle, and a bundle has at least one card.

Write the function `mostBundles(runs, n)` (in Python and C: `most_bundles`) that returns that number.
