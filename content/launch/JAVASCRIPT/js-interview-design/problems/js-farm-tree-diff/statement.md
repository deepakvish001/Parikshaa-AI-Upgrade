A farm shows its fields, sheds and crops on a screen. The screen is a tree of nodes `{ tag, key, value, children }`. To redraw only what changed, you must compare the old tree with the new one.

**Write `diff(oldTree, newTree)`** and return an array of strings, the patches, in the order below.

**Names.** A child with a key is named by its key. A child whose `key` is `null` is named `#0`, `#1`, … : it is counted only among the children **without** a key of the same parent. An old child and a new child of one parent are the same child if they have the same name. The path of the root is `/`; the path of a child is the parent's path, then the name, with `/` between (`/north/#0`).

**Comparing two nodes that are the same**, at path `p`:

1. If their tags differ, add `REPLACE p` and look no further inside.
2. If their values differ, add `TEXT p v`, where `v` is the new value.
3. For every old child whose name is missing in the new node, in old order, add `REMOVE c` (`c` is the child's path).
4. Go through the new children from left to right. Keep a number `last`, at first `-1`. A new name: add `INSERT c i`, where `i` is its index among the new children. A known name, with old index `j` among all old children: if `j < last`, add `MOVE c i`, else set `last = j`. Then compare the two children by these same rules.

The two roots are always the same node.
