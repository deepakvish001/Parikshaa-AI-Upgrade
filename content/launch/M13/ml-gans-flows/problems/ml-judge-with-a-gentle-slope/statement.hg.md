Ek judge har photo ko score deta hai. Photo $d$ numbers ki row $x$ hai, aur judge ek network hai jisme $h$ units ki ek hidden layer hai:

$$f(x) = \sum_{j=1}^{h} a_j \, \phi(u_j), \qquad u_j = \sum_{i=1}^{d} x_i W_{ij} + b_j$$

Mod $\phi$ ya to `tanh` hai ya `softplus`, yaani natural log ke saath $\log(1 + \exp(u))$.

Asli aur nakli photos ke beech judge na bahut teekha hona chahiye, na bahut flat. Har $k$ ke liye asli photo $r_k$ aur nakli photo $q_k$ ko 0 se 1 tak ke diye hue number $e_k$ se mila kar ek point banta hai: $p_k = e_k r_k + (1 - e_k) q_k$. $n$ points par penalty ye hai

$$P = \frac{\text{lam}}{n} \sum_{k=1}^{n} \left(\|\nabla_x f(p_k)\| - 1\right)^2$$

jahan $\nabla_x f$ photo ke hisaab se score ka gradient hai aur $\| \cdot \|$ vector ki aam lambai hai.

**`slope_penalty(real, fake, mix, W, b, a, lam, bend)` likho.** `real` aur `fake` ki shape `(n, d)` hai, `mix` ki `(n,)`, `W` ki `(d, h)`, `b` aur `a` ki `(h,)`; `bend` string `"tanh"` ya `"softplus"` hai. Chaar cheezein return karo: $P$, aur `W`, `b` aur `a` ke hisaab se uske exact gradients, har ek apne weight ki shape mein.

Jis point par $\|\nabla_x f\|$ exactly 0 ho, wo bhi $P$ mein $\text{lam} / n$ jodta hai, lekin sabhi gradients mein 0 jodta hai. Points $p_k$ fixed numbers hain: wo weights par depend nahi karte. Inputs ko mat badalna. Bade $|u_j|$ se `inf` ya `nan` nahi aana chahiye.
