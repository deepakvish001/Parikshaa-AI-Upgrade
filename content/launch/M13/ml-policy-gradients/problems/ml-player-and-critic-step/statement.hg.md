Actor (player) aur critic (coach) ko ek saath train karo, **har ek hop** ke baad dono update karke.

**`play_and_learn(X, nxt, rew, theta, w, start, u, alpha, beta, gamma)` likho.** Pathar `s` ke features `X[s]` ($x$) hain. `theta`: har feature ki ek row, har hop ka ek column. `u` ke har number ke liye ek hop karo.

$$p = \text{softmax}(x^\top \theta) \qquad v(s) = x \cdot w$$

Pathar `s` se ek hop, agle number `u` ke saath:

1. Hop `a` wo **pehla** hai jiske liye $p_0 + \dots + p_a > u$.
2. Wo `rew[s][a]` ($r$) kamaata hai aur `nxt[s][a]` ($s'$) par le jaata hai. `-1` matlab game khatam, tab $v(s') = 0$.
3. $\delta = r + \gamma \cdot v(s') - v(s)$.
4. $w \leftarrow w + \beta \cdot \delta \cdot x$.
5. $\theta \leftarrow \theta + \alpha \cdot \gamma^k \cdot \delta \cdot \nabla_\theta \log p_a$, jahan $k$ **isi game mein pehle** hue hops ki ginti hai.

Ek hop ki har cheez hop se **pehle** ke weights use karti hai. Game khatam ho to agla hop pathar `start` se naya game shuru karta hai.

**Final `theta`, final `w` aur khatam hue games ki ginti return karo.** Inputs ko mat badalna. Scores 1000 tak ho sakte hain.
