Do cousins **Rang Milao** khelte hain, apna banaya hua chhota card game. Table ki `R` situations hain aur `C` cards, dono 0 se numbered. Har situation mein sirf kuch cards **allowed** hain: `allowed[s, c]` 1 ya 0 hai, aur har situation mein kam se kam ek card allowed hai.

Computer player situation `s` mein card `c` khelne ka score `Q[s, c]` rakhta hai, shuru mein sab zero. Is pal ke scores ke saath uski aadat $\pi(c \mid s)$, yaani har card ka chance, ye hai:

- `eps` hissa **saare allowed** cards mein barabar bantta hai.
- `1 - eps` hissa **best** cards mein barabar bantta hai: wo allowed cards jinka score sabse unche allowed score se `1e-9` ke andar hai.
- Jo card dono mein aata hai use dono hisse milte hain. Jo card allowed nahi, uska chance 0 hai.

Wo log se seekhta hai. Row `(s, c, r, z)` kehti hai: situation `s` mein card `c` khela gaya, `r` points mile, aur table ab situation `z` mein hai; `z = -1` ka matlab game khatam, aage kuch nahi. Target agle card ka intezaar nahi karta. Wo `z` mein player ki apni aadat par average leta hai, us pal ki table se:

$$\text{target} = r + \gamma \sum_{c'} \pi(c' \mid z) \, Q[z, c']$$

Game khatam ho to target $r$ hai. Phir $Q[s, c] \leftarrow Q[s, c] + \alpha \, (\text{target} - Q[s, c])$, aur agli row ko ye badlaav dikhta hai.

**`learn_cards(allowed, log, alpha, gamma, eps)` likho.** `log` shape `(n, 4)` ka integer array hai. `(R, C)` shape ke do arrays return karo: aakhri row ke baad ke scores, aur in final scores ki aadat.
