The balls of a cricket innings are a linked list. **For each innings, print how many balls scored exactly `x` runs, then their ball numbers.** Ball 1 is the first ball. If no ball scored `x` runs, print just `0`.

The list is given as arrays: card `i` is a node with value `run[i]` and next node `next[i]`, and `0` plays the role of `nullptr` / `null`. Card `h` is ball 1, the card it points to is ball 2, and so on. Write a function `findAll(run, next, h, x)` (in Python and C: `find_all`) that walks the list from `h` and returns the positions of all matching nodes. You may also build real nodes first.

> **Note:** A card number is only a label: card `1` can be ball `4`. Print **ball numbers**, the positions along the list counted from `1` at the head.
