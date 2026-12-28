Gaon ka ek school aisa app chahta hai jo photo se chidiya ka naam bataye. Phones saste hain, isliye do numbers tay karte hain ki kaunsa network chalega: kitna **store** karna hai, aur ek photo ke liye kitna **compute** karna hai.

Photo ka shape $(C, H, W)$ hai: channels, rows, columns. Network layers ki list hai, aur usme har layer apne input par baith jaati hai:

- `conv out k s p b`: **saare** input channels par $k \times k$ size ke `out` kernels, stride $s$, har taraf $p$ khaali rows aur columns.
- `pool k s`: $k \times k$ window, stride $s$, koi padding nahi. Channels wahi rehte hain aur ye kuch nahi seekhta.
- `dense out b`: har output pichhli layer ke **saare** numbers padhta hai, unka shape jo bhi ho. Output `out` numbers ki seedhi list hai.

`conv` aur `pool` ke baad nayi side $⌊(\text{side} + 2p - k) / s⌋ + 1$ hai, pool ke liye $p = 0$. Jab $b = 1$ ho, to har output channel (ya har dense output) ek bias bhi seekhta hai.

Har layer ke liye nikalo:

- **params**: seekhe jaane wale saare numbers, weights aur biases;
- **work**: ek photo ke liye multiply-adds. Ek weight ek output jagah par ek baar lage to 1 gino. Biases aur pooling 0 gine jaate hain. Khaali border ki jagah kisi bhi jagah jaisi gini jaati hai.

**`network_bill(shape, layers)` likho.** `shape` `(C, H, W)` hai aur `layers` tuples ki list, jaise `("conv", 16, 3, 1, 1, 1)`, `("pool", 2, 2)`, `("dense", 10, 0)`. Poore numbers ki do lists return karo, `params` aur `work`, har layer ke liye ek entry.

Function ke aas paas ka program dono totals aur har list ki sabse bhaari layer bhi print karta hai.
