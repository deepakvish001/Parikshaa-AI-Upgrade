`L` layers ke Jacobians multiply karo aur dono orders ke multiplications gino.

Ek input ke paas, layer $i$ ka input chhote vector $u$ se hile to output itna hilta hai:

$$v = s_i \odot (W_i u)$$

$W_i$ me har output ki row aur har input ka column, $s_i$ me har output ki ek slope, aur $\odot$ number by number multiply. Layer $i$ layer $i + 1$ ko feed karti hai. Network ke Jacobian $J$ me har final output ki row aur har pehle input ka column hai. Wo layer Jacobians ka matrix product hai, do tareeko se banta hai:

- **output side se:** aakhri layer se shuru karke pehle ki layers ek ek jodo, layer 1 tak;
- **input side se:** layer 1 se shuru karke baad ki layers ek ek jodo, layer $L$ tak.

$p \times q$ table guna $q \times r$ table me $p \cdot q \cdot r$ multiplications lagte hain. Layer ka apna Jacobian banana free hai.

**`chain_and_bills(weights, slopes)` likho.** Dono $L$ arrays ki lists hain, layer 1 pehle: `weights[i]` ki shape `(outputs, inputs)`, `slopes[i]` ki `(outputs,)`.

**Teen cheezein return karo: $J$, output side ka cost aur input side ka cost.** Ek layer ho to dono cost 0. Inputs ko mat badalna.
