Find where a page lands when a stream of `n` pages is shuffled with a **buffer** of `B` slots: the chance it is sent by place `p`, and its expected place.

Pages are numbered `0` to `n - 1` in reading order, output places from `0` too.

1. Put the first $\min(n, B)$ pages into the buffer.
2. For each further page, in order: choose one slot of the buffer, every slot with the same chance, independent of everything else; send its page to the next output place; put the new page into that slot.
3. When the stream is over, send the pages left in the buffer in a uniformly random order.

For page `i` and a place `p`, work out exactly:

- the chance that page `i` is sent to a place **at most** `p`;
- the **expected** place of page `i`.

Both have a closed form. $n$ and $B$ go up to $10^{15}$, so walking through the steps is not possible, and a power like $(1 - 1/B)^k$ must be computed with care.

**Write `where_it_lands(n, B, i, p)`.** `n` and `B` are whole numbers; `i` and `p` are 1-D `int64` arrays of the same length. **Return two 1-D float arrays:** the chances and the expected places, one for each pair `(i[k], p[k])`.
