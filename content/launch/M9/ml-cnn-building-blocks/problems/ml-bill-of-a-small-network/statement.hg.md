Chhote network ki har layer ke liye store hone wale numbers aur ek photo ka kaam gino.

Photo ka shape $(C, H, W)$ hai. List ki har layer apne input par fit hoti hai:

- `conv out k s p b`: **saare** input channels par $k \times k$ ke `out` kernels, stride $s$, har taraf $p$ zero rows aur columns.
- `pool k s`: $k \times k$ window, stride $s$, padding nahi. Channels wahi, kuch nahi seekhta.
- `dense out b`: har output pichhli layer ke **saare** numbers padhta hai. Output `out` numbers ki flat list.

`conv` aur `pool` ke baad naya side $⌊(\text{side} + 2p - k) / s⌋ + 1$ hai (pool ke liye $p = 0$). $b = 1$ ho to har output channel (ya dense output) ek bias bhi seekhta hai.

Har layer ke liye:

- **params**: saare seekhe numbers, weights aur biases;
- **work**: ek photo ke multiply-adds. Ek output jagah par ek baar use hua weight 1. Biases aur pooling 0. Border jagah baaki jaisi.

**`network_bill(shape, layers)` likho.** `shape` `(C, H, W)` hai, `layers` tuples ki list jaise `("conv", 16, 3, 1, 1, 1)`, `("pool", 2, 2)`, `("dense", 10, 0)`. Whole numbers ki do lists `params` aur `work` return karo, har layer ki ek entry.
