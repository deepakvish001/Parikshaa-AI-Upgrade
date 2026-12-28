Ek network vector ko $L$ layers se ek ke baad ek guzaarta hai. Hum use ek input ke paas dekhte hain. Jab layer $i$ ka input ek chhote vector $u$ se hilta hai, to uska output itna hilta hai:

$$v = s_i \odot (W_i u)$$

$W_i$ layer ka weight table hai, har output ki ek row aur har input ka ek column. $s_i$ mein har output ka ek slope hai, aur $\odot$ ka matlab hai number se number ka guna. Layer $i$ ka output hi layer $i + 1$ ka input hai.

Poore network ke **Jacobian** $J$ mein har aakhri output ki ek row aur har pehle input ka ek column hai. Entry $J_{rc}$ batati hai ki input $c$ hilne par output $r$ kitni tezi se hilta hai.

Har layer ka apna Jacobian hota hai. Network ka $J$ unka matrix product hai, aur ye product do tarah se nikal sakta hai:

- **output ki taraf se:** aakhri layer ke Jacobian se shuru karo aur pehle wali layers ko ek ek karke jodo, layer 1 tak;
- **input ki taraf se:** layer 1 ke Jacobian se shuru karo aur baad wali layers ko ek ek karke jodo, layer $L$ tak.

$p$ rows aur $q$ columns ke table ko $q$ rows aur $r$ columns ke table se guna karne mein $p \cdot q \cdot r$ multiplications lagte hain. Layer ka apna Jacobian banana free hai, aur usse shuru karna bhi.

**`chain_and_bills(weights, slopes)` likho.** Dono $L$ arrays ki lists hain, layer 1 pehle: `weights[i]` ka shape `(outputs, inputs)` hai aur `slopes[i]` ka shape `(outputs,)`. Teen cheezein return karo: $J$, output ki taraf se cost, aur input ki taraf se cost. Ek hi layer ho to dono cost 0 hain. Inputs ko mat badalna.
