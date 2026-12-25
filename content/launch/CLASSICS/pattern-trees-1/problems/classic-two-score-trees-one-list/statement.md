Two cricket clubs store the scores of their players, each in a **binary search tree**: for every node, all keys on its left are smaller than its key and all keys on its right are larger. The keys inside one tree are all different, but the two trees may hold the same score.

The clubs now play as one team. **Return all the scores of both trees in one list from smallest to largest.** A score that is in both trees appears twice.

The trees are given as arrays: node `1` is the root of a tree that is not empty, `left[u]` and `right[u]` are the children of node `u` (`0` = none) and `key[u]` is its score. Try to use little extra memory besides the trees and the answer. Two paths down the trees are enough. For heights `h1` and `h2`, that is `O(h1 + h2)`.

Write the function `mergedScores(key1, left1, right1, key2, left2, right2)` (in Python and C: `merged_scores`).
