Ration shop ka ek chhota model cards par haath se likhe naam padhta hai. Ye $L$ blocks ki line hai, input se ginti $l = 1, 2, \dots, L$. Batch ki har row $h$ har block se guzarti hai aur block usme kuch **jodta** hai:

$$h \leftarrow h + F_l(h), \qquad F_l(h) = \text{relu}(h\,W_l + b_l)$$

$W_l$ block ka square weight matrix hai, $b_l$ uski bias row, aur $\text{relu}(z)$ tab $z$ hai jab $z$ 0 se upar ho, warna 0. `test` mode mein yahi hota hai.

`train` mode mein do tarah ke sikke uchhalte hain. Saare draws diye gaye hain, 0 se 1 tak ke numbers.

- **Taar (wires).** Har weight ka apna draw hai. Draw `wire_keep` se **chhota** ho to weight rehta hai, warna is pass ke liye 0 ho jaata hai. Bache hue weights `wire_keep` se divide hote hain. Weights ka ek hi set poore batch ke kaam aata hai. Biases kabhi nahi girte.
- **Blocks.** Block $l$ is chance se use hota hai:

$$p_l = 1 - \frac{l}{L}\,(1 - \text{last\_keep})$$

  Batch ki har row ka har block ke liye apna draw hai. Draw $p_l$ se **chhota** ho to row $h + F_l(h) / p_l$ ban jaati hai, jahan $F_l$ wahi weights leta hai jo taar ke sikkon ne chhode. Warna row is block se bina badle nikal jaati hai.

**`run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, training)` likho.** Shapes: `x` `(n, d)`, `weights` aur `wire_draws` `(L, d, d)`, `biases` `(L, d)`, `block_draws` `(L, n)`. `training` `True` ya `False` hai; `False` ho to draws ko mat dekho. Aakhri block ke baad ki rows return karo, shape `(n, d)`. Inputs ko mat badalna.
