Alag-alag size ki photos ke liye latent diffusion model ka latent size, token counts aur attention memory nikaalo.

**`photo_room(photos, f, z, p, blocks, heads, size, room)` likho.** `photos` integer array `(N, 2)` hai, har row mein `H` aur `W`; `blocks` integer array `(L,)` hai jisme kam se kam ek value 0 se badi.

1. **Chhota block.** Photo mein 3 colours hain. Encoder har `f` rows aur `f` columns ko `z` numbers wali ek jagah banata hai. Side `f` ka multiple na ho to pad hoti hai, yaani division **upar round** hota hai; isse `h` aur `w` milte hain.
2. **Bachat.** `saved` = `3 * H * W` (asli sides) / `z * h * w`.
3. **Levels.** `L` levels. Level 0 `h` by `w` hai; har agla level dono sides aadhi karta hai, **upar round** karke.
4. **Tokens.** Har level par `p` by `p` squares mein kaato; border wala kata square bhi gina jaata hai, isliye dono sides ko `p` se divide karke **upar round** karo. Har square ek token.
5. **Memory.** Level `i` mein `blocks[i]` attention layers hain. Har layer mein `heads` heads; har head tokens-by-tokens table rakhta hai, har number `size` bytes. `memory` ek photo ke liye saare levels ki saari layers ka jod hai.
6. **Batch.** `fits` is photo ki sabse zyada copies hain jinki kul memory `room` bytes se zyada na ho; `0` bhi ho sakta hai.

**Paanch arrays return karo**: `h`, `w` `(N, 2)`, `saved` `(N,)`, tokens `(N, L)`, `memory` `(N,)` aur `fits` `(N,)`. `saved` ke alawa sab exact whole numbers hain; `memory` $10^{18}$ paar kar sakta hai.
