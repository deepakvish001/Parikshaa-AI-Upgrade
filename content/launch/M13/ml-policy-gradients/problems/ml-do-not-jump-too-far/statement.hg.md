Hamare card game Rang Jodo mein ek bot din bhar games khel chuka hai. Har baari ke liye humne rakha hai ki usne kya dekha, kaunsa card khela, **tab** us chaal ka chance kitna tha, aur baari ummeed se kitni behtar gayi. Ab bot isi log se kai baar seekhta hai. Agar wo us bot se bahut door chala jaaye jisne log banaya tha, to log uske liye sach nahi rehta. Isliye uske steps do tarah se roke jaate hain.

Baari `i` ke features `X[i]` hain, inhe $x_i$ kaho, chaal `act[i]` hai, ise $a_i$ kaho, rakha hua log chance `old_logp[i]` hai aur advantage `adv[i]`, ise $A_i$ kaho. Weights `theta` (har feature ki ek row, har chaal ka ek column) ke saath bot ke chances $\pi(\cdot \mid x) = \text{softmax}(x^\top \theta)$ hain. Ab aur tab ka ratio hai

$$r_i = \exp(\log \pi(a_i \mid x_i) - \text{old}_i)$$

**Ek step** baariyon ka ek block $B$ leta hai aur ye loss ghatata hai. Yahan $\text{clip}(r)$ matlab $r$ ko $1 - c$ se $1 + c$ ki range mein dhakelna, aur $c$ `clip` hai:

$$L = -\frac{1}{|B|} \sum_{i \in B} \min(r_i \cdot A_i,\ \text{clip}(r_i) \cdot A_i) \qquad \theta \leftarrow \theta - lr \cdot \nabla_\theta L$$

Jab `min` ke dono hisse barabar hon, to pehle wale ka slope lo.

**Ek epoch** baariyon ko diye hue kram mein, `size` baariyon ke blocks mein leta hai. Aakhri block chhota ho sakta hai: $|B|$ uski asli lambai hai.

**Har epoch ke baad** naapo ki bot kitni door gaya, **saari** `n` baariyon par:

$$K = \frac{1}{n} \sum_{i} (r_i - 1 - \log r_i)$$

Agar $K$ `limit` se **bada** hai, to ye poora epoch wapas lo aur ruk jao. Warna aage badho, zyada se zyada `epochs` epochs tak.

**`careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit)` likho.** Aakhri `theta`, kitne epochs **rakhe gaye**, aur return kiye weights ka $K$ return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
