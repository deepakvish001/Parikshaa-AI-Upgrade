In a relay race a runner may start only after every runner who hands a baton to them has arrived. The entries of our engine follow the same rule: slopes can only be sent back safely when the entries stand in a list with **every parent before its child**.

An `Entry` is a number that keeps a tuple `parents`: the entries it was made from (one, two, or none for a leaf). The same entry can be a parent of many others, and can also stand twice in one tuple.

**Write `ledger_order(root)`.** It returns a list with every entry that can be reached from `root` through `parents`, `root` included, each exactly once, in this fixed order. To **visit** an entry means:

1. If it was visited before, do nothing.
2. Otherwise visit its parents one after the other, from left to right.
3. Then write the entry itself at the end of the list.

The answer is the list after visiting `root`. Entries on the tape that `root` does not depend on stay out of it. A chain of parents can be 50000 entries long.

The program around your function builds the entries from a **tape** (one operation a line, numbered from 0) and prints the line numbers of your list. The order does not depend on the numbers inside, so the tape leaves them out and every `value` is `0.0`.
