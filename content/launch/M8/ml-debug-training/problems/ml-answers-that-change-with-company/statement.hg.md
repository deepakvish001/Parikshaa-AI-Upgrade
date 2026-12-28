Ek chhota network bus stop ke announcements sunta hai aur har clip ko clearness score deta hai. Isme **batch normalisation** wali ek hidden layer hai. Clip `X` ki ek row $x$ hai, aur is matrix ka shape `(n, d)` hai.

Network ek dictionary `net` hai: `A` (shape `(d, h)`), `v` (shape `(h,)`) aur number `c` uske weights hain; `mean` aur `var` (shape `(h,)`) hidden units ka running mean aur running variance hain; `rate` ek number $r$ hai.

**`learn(net, X)` sahi hai aur waisa hi rahega.** Wo ek learning batch dekhta hai, $H = XA$ nikalta hai, $H$ ke har column ka mean $\mu$ aur variance $\sigma^2$ leta hai (rows ki ginti se divide karke), aur running values ko khiskata hai:

$$\text{mean} \leftarrow (1 - r) \cdot \text{mean} + r \cdot \mu \qquad \text{var} \leftarrow (1 - r) \cdot \text{var} + r \cdot \sigma^2$$

Jaanch aasaan rahe, isliye yahan weights fixed rakhe gaye hain.

**`score(net, X)` ko** network ke use ke samay naye clips ko score **dena chahiye**. Har clip ke liye, $h = xA$ aur $\epsilon = 0.00001$ (program mein `EPS`) ke saath, unit dar unit:

$$u = \frac{h - \text{mean}}{\sqrt{\text{var} + \epsilon}} \qquad s = \sum_{j} v_j \cdot \max(u_j, 0) + c$$

Ye `n` scores ka array return karta hai. Clip ka score us clip par aur learning batches se seekhi baaton par depend karta hai, aur kisi cheez par nahi. Score dene se `net` aur `X` waise hi rehte hain jaise the.

**Logon ko kya dikhta hai.** Learning ke dauraan sab theek hai. Use mein, wahi clip subah ek score paata hai aur shaam ko doosra. Akele bheje gaye clip ko hamesha theek `c` score milta hai, usme kuch bhi ho.

Program chalta hai. **Galti dhoondo aur `score` ko theek karo.**
