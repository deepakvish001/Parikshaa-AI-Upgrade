Photo ke shape ko layers ki list mein follow karo aur pehli layer dhoondho jo chal nahi sakti.

Photo $(C, H, W)$ se shuru hoti hai: channels, rows, columns. Flat list $(n)$ hai. Layers:

- `conv c_in c_out k s p`: $k \times k$ kernel, stride $s$, **har** taraf $p$ khaali rows ya columns. Teen axes aur theek `c_in` channels chahiye. Naya shape $(c_{out}, H', W')$.
- `pool k s`: $k \times k$ window, stride $s$, padding nahi. Teen axes chahiye, channels wahi.
- `flatten`: $(C, H, W)$ se $(C \cdot H \cdot W)$. Teen axes chahiye.
- `dense n_in n_out`: theek `n_in` numbers ki flat list chahiye, $(n_{out})$ deti hai.

`conv` aur `pool` (jahan $p = 0$) ke liye, neeche round:

$$H' = \left⌊\frac{H + 2p - k}{s} \right⌋ + 1$$

Window kam se kam ek baar fit hona chahiye: $H + 2p \ge k$, aur $W$ ke liye bhi. Koi zaroorat poori na ho to layer **chal nahi sakti**.

**`trace_shapes(shape, layers)` likho.** `shape` `(C, H, W)` hai. `layers` tuples ki list hai jaise `("conv", 3, 8, 5, 1, 2)`, `("pool", 2, 2)`, `("flatten",)`, `("dense", 200, 10)`. Har chal gayi layer ke baad ke shapes ki list, aur pehli na chal sakne wali layer ka number (1 se), ya sab chalein to `0`, return karo. Us layer par ruko.
