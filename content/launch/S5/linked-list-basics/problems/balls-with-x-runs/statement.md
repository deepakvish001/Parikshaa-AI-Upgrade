In the inter-hostel cricket match, Ishaan keeps the score on loose cards: one card for each ball. A card has the runs scored on that ball and the number of the card for the **next** ball. After the match the cards got shuffled in the box, but the links still give the order: card `h` is ball 1, the card it points to is ball 2, and so on.

Coach Rathore asks a question about one number `x`. **For each innings, print how many balls scored exactly `x` runs, and then their ball numbers** (ball 1 is the first ball of the innings). If no ball scored `x` runs, print just `0`.

The cards form a singly linked list given as arrays: card `i` is a node with value `run[i]` and next node `next[i]`, and `0` plays the role of `nullptr` / `null`. Write a function `findAll(run, next, h, x)` (in Python and C: `find_all`) that walks the list from `h` and returns the positions of all the matching nodes. You may also build real nodes from the arrays first.

> **Note:** A card number is only a label. Card `1` can be ball `4`. The coach wants **ball numbers**: positions along the list, counted from `1` at the head.
