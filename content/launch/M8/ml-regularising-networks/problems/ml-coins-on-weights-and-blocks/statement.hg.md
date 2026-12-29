Residual blocks ka stack chalao jisme weights aur poore blocks random drop hote hain.

Blocks input se $l = 1, 2, \dots, L$ hain. Har row $h$ har block se guzarti hai, jo kuch **jodta** hai:

$$h \leftarrow h + F_l(h), \qquad F_l(h) = \text{relu}(h\,W_l + b_l)$$

$W_l$ square hai, $b_l$ bias row, aur $\text{relu}(z)$ 0 se upar ho to $z$, warna 0. Ye `test` mode hai.

`train` mode mein do tarah ke draws (0 se 1 tak numbers) diye hain.

- **Wires.** Har weight ka apna draw. Draw `wire_keep` se **chhota** ho to weight rehta hai, warna is pass mein 0. Rakhe weights `wire_keep` se divide hote hain. Weights ka ek set poore batch ke liye. Biases kabhi drop nahi hote.
- **Blocks.** Block $l$ is chance se use hota hai

$$p_l = 1 - \frac{l}{L}\,(1 - \text{last\_keep})$$

  Har row ka har block ke liye apna draw hai. Draw $p_l$ se **chhota** ho to row $h + F_l(h) / p_l$ banti hai, jahan $F_l$ wire draws ke baad bache weights use karta hai. Warna row waisi hi nikal jaati hai.

**`run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, training)` likho.** `x` `(n, d)`, `weights` aur `wire_draws` `(L, d, d)`, `biases` `(L, d)`, `block_draws` `(L, n)`. `training` `True` ya `False` hai; `False` ho to draws ignore hote hain. Aakhri block ke baad ki rows, `(n, d)`, return karo. Inputs ko mat badalna.
