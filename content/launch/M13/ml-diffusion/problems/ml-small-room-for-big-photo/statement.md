For photos of different sizes, work out the latent size, the token counts and the attention memory of a latent diffusion model.

**Write `photo_room(photos, f, z, p, blocks, heads, size, room)`.** `photos` is an integer array `(N, 2)` with `H` and `W` per row; `blocks` is an integer array `(L,)` with at least one value above 0.

1. **Small block.** A photo has 3 colours. The encoder turns every `f` rows and `f` columns into one place with `z` numbers. Sides not a multiple of `f` are padded, so division **rounds up**, giving `h` and `w`.
2. **Saving.** `saved` = `3 * H * W` (real sides) / `z * h * w`.
3. **Levels.** `L` levels. Level 0 is `h` by `w`; each next level halves both sides, **rounding up**.
4. **Tokens.** On each level cut into `p` by `p` squares; a cut square at the border counts, so both sides divided by `p` **round up**. Each square is one token.
5. **Memory.** Level `i` has `blocks[i]` attention layers. Each layer has `heads` heads; each head keeps a tokens-by-tokens table of `size` bytes per number. `memory` sums all layers of all levels, for one photo.
6. **Batch.** `fits` is the most copies of this photo with total memory at most `room` bytes; may be `0`.

**Return five arrays**: `h`, `w` as `(N, 2)`, `saved` `(N,)`, tokens `(N, L)`, `memory` `(N,)` and `fits` `(N,)`. All but `saved` are exact whole numbers; `memory` can pass $10^{18}$.
