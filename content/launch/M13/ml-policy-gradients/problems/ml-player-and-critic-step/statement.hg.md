Tara ne ek chhota board game banaya: ek token nadi ke patthar se patthar par koodta hai. Do seekhne wale kaam baant-te hain. **Player** chhalaang chunta hai. **Coach** andaza lagata hai ki ek patthar se aage kitne points aur aayenge. **Har ek chhalaang** ke baad dono usse seekhte hain.

Patthar `s` ko numbers `X[s]` batate hain, inhe $x$ kaho. Player table `theta` (har feature ki ek row, har chhalaang ka ek column) se chhalaangon ko score deta hai aur scores ko chances mein badalta hai. Coach ka andaza $v(s)$ hai.

$$p = \text{softmax}(x^\top \theta) \qquad v(s) = x \cdot w$$

Patthar `s` se ek chhalaang, agle number `u` ke saath:

1. Chuni hui chhalaang `a` wo **pehli** hai jiske liye $p_0 + \dots + p_a > u$ ho.
2. Chhalaang se `rew[s][a]` milta hai, ise $r$ kaho, aur token `nxt[s][a]` par jaata hai, ise $s'$ kaho. Value `-1` ka matlab game khatam, aur tab $v(s') = 0$.
3. **Surprise** hai $\delta = r + \gamma \cdot v(s') - v(s)$.
4. Coach seekhta hai: $w \leftarrow w + \beta \cdot \delta \cdot x$.
5. Player seekhta hai: $\theta \leftarrow \theta + \alpha \cdot \gamma^k \cdot \delta \cdot \nabla_\theta \log p_a$. Yahan $k$ **isi game mein pehle** ho chuki chhalaangon ki ginti hai.

Ek chhalaang ka sab kuch ($p$, dono andaze, $\delta$) chhalaang se **pehle** wale weights se nikalta hai. Game khatam hone par agli chhalaang patthar `start` se naya game shuru karti hai.

**`play_and_learn(X, nxt, rew, theta, w, start, u, alpha, beta, gamma)` likho.** `u` ke har number ke liye ek chhalaang lagao. Aakhri `theta`, aakhri `w` aur khatam hue games ki ginti return karo. Inputs ko mat badalna. Scores 1000 tak bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
