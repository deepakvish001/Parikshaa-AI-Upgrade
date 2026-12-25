A scroll in a conservation room is a row of signs. Each sign has a weight from `0` to `9`. The scroll is wound on a roller that can hold at most `cap` signs. A scribe does two kinds of work:

- `1 l r p`: write a **copy** of the signs at places `l` to `r`, and stitch the copy in right after the first `p` signs. The original passage stays where it is (`p` may point inside it; the copy is of the passage as it was before stitching). If the scroll now has more than `cap` signs, signs are cut off **from its start** until exactly `cap` remain.
- `2 l r`: report the total weight of the signs at places `l` to `r`.

**Answer every work of kind `2`.** Write the function `wrappedScroll(a, cap, ops)` (in Python and C: `wrapped_scroll`) that returns the totals in order.
