Ek chhota model recipes padhta hai. Batch mein `m` recipes hain, har ek mein `n` shabd, aur har shabd `d` numbers ki ek row hai. Model shabdon ko `heads` heads se dekhta hai. Har head ke paas **har shabd ke** barabar ginti ke aas paas wale numbers hain: $r = d / \text{heads}$ ho to head $h$ ke numbers $hr$ se $hr + r - 1$ tak hain. Heads, shabd aur numbers sab 0 se gine jaate hain.

Har recipe aur har head ke liye `head_tables` ko ek table banani hai jo bataye ki is head ke liye do shabd kitne milte julte hain. $x_{s,j}$ recipe ke shabd $s$ ka number $j$ hai, to shabd $s$ aur $u$ ka cell hai

$$T_{s,u} = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} x_{s,\,hr+j} \cdot x_{u,\,hr+j}$$

Ek tester ne 4 shabd aur 2 heads wali recipe li aur **sirf shabd 1** badla. Head 0 mein shabd 2 aur 3 ka cell hil gaya, jabki un dono ko kisi ne chhua nahi. Head 1 mein kuch bhi nahi hila. Ek shabd wali recipes par, ya ek hi head ke saath, koi test kabhi fail nahi hua.

Program bina error ke chalta hai, aur result ki shape sahi hai. **Galti dhoondo aur `head_tables(x, heads)` ko theek karo.** `x` ki shape `(m, n, d)` hai, aur `heads` se `d` poora divide hota hai. Tables ko shape `(m, heads, n, n)` mein return karo. Inputs ko mat badalna. Function ke aas paas ka padhna aur print karna sahi hai.
