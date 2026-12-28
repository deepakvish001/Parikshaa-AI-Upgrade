A studio wants to restore big photos, but its model runs out of memory. So an encoder first turns every photo into a small block of numbers, and the model works there. Before renting a machine, the studio wants to do the sums for `N` photos of different sizes.

1. **Small block.** A photo has `H` rows, `W` columns and 3 colours. The encoder makes one row out of `f` rows and one column out of `f` columns, with `z` numbers at each place. If a side is not a multiple of `f`, the photo is first made longer on that side, so the division **rounds up**. The block has `h` rows and `w` columns.
2. **Saving.** `saved` is `3 * H * W`, with the real sides of the photo, divided by `z * h * w`.
3. **Levels.** The model has `L` levels. Level 0 has sides `h` and `w`. Each next level halves both sides, **rounding up**.
4. **Tokens.** On each level the block is cut into squares of `p` by `p`. A cut square at the border counts as a whole one, so both sides divided by `p` **round up** again. Each square is one token.
5. **Memory.** Level `i` has `blocks[i]` attention layers. A layer has `heads` heads, and each head keeps a table of tokens by tokens, with `size` bytes for each number. `memory` is the sum over all layers of all levels, for one photo.
6. **Batch.** `fits` is the largest number of copies of this photo whose memory together is at most `room` bytes. It may be `0`.

**Write `photo_room(photos, f, z, p, blocks, heads, size, room)`.** `photos` is an integer array of shape `(N, 2)` with `H` and `W` in each row, `blocks` an integer array of shape `(L,)` with at least one value above 0. Return five arrays: the sides `h`, `w` of shape `(N, 2)`, `saved` of shape `(N,)`, the tokens of shape `(N, L)`, `memory` of shape `(N,)` and `fits` of shape `(N,)`. All but `saved` hold exact whole numbers, and `memory` can pass $10^{18}$.
