A scroll is a row of signs, each with a weight from `0` to `9`, and it can hold at most `cap` signs. There are two kinds of work:

- `1 l r p`: write a **copy** of the signs at places `l` to `r`, and put the copy right after the first `p` signs. The original stays where it is (`p` may point inside it; the copy is of the passage as it was before). If there are now more than `cap` signs, signs are cut off **from the start** until exactly `cap` remain.
- `2 l r`: report the total weight of the signs at places `l` to `r`.

**Answer every work of kind `2`.** Write the function `wrappedScroll(a, cap, ops)` (in Python and C: `wrapped_scroll`) that returns the totals in order.
