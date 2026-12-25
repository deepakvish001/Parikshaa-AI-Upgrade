A shop writes the whole bill on one line, like `rice+dal+soap`. The line can hold at most `cap` characters, not counting the end mark.

**Write `int addItem(char *bill, const char *item, int cap)`.** Add `item` to the end of `bill`. If `bill` already has something, put one `+` before the item. If the new bill would be longer than `cap`, change **nothing** and return `0`. Otherwise add it and return `1`.

A rejected item does not stop later ones: a shorter item may still fit. The array behind `bill` has room for `cap + 1` bytes; write no byte beyond them.
