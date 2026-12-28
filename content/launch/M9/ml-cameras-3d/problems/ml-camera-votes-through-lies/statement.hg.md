Ek drone sapaat khet ki do photos leta hai. Ek program spots ko milata hai: wo kehta hai ki photo 1 ka spot $(x, y)$ photo 2 ka spot $(u, v)$ hai. Inmein se kai matches jhooth hain. Sachche matches sab ek hi 3 × 3 matrix $H$ par chalte hain, kyunki khet sapaat hai:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Chaar matches $H$ ko ek multiple tak tay kar dete hain. Isliye chaar matches ke chhote **samples** diye hue kram mein aazmaye jaate hain, aur har match vote deta hai. Random chunaav pehle hi ho chuka hai: wo `samples` mein hai.

Ek photo ke teen spots $P, Q, S$ ke liye $D(P, Q, S) = (Q - P)_x (S - P)_y - (Q - P)_y (S - P)_x$ maano.

**Ek ke baad ek sample:**

1. Use **chhodo** agar uske matches ki chaar tikdiyon mein se kisi ek ka (dono photos mein ek hi kram mein) $|D|$ photo 1 ya photo 2 mein `flat` se kam hai, ya $D$ ka sign dono photos mein alag hai. Drone khet ke upar udta hai, isliye use khet kabhi mirror mein nahi dikhta.
2. Warna wo $H$ lo jo uske chaaron matches par bilkul sahi baithe, us sign ke saath jisse chaaron par $c > 0$ ho; chhodne ka niyam pakka karta hai ki aisa sign hai.
3. **Votes:** match $H$ ko vote deta hai agar photo 1 ke uske spot par $c > 0$ hai **aur** $(a/c,\ b/c)$ se $(u, v)$ ki doori zyada se zyada `limit` hai.
4. Agar is sample ke votes pehle ke har sample se zyada hain, to ye naya **best** hai. Barabar votes se kuch nahi badalta.
5. **Kaafi hai?** Ye chhode hue sample ke baad bhi hota hai. $i$ ab tak dekhe gaye samples ki ginti hai, chhode hue bhi, aur $w$ best ke votes divided by matches ki ginti (best na ho to 0). Ruko agar

$$(1 - w^4)^i \le \text{miss}$$

Ye is baat ka chance hai ki lagataar $i$ samples mein se har ek mein koi jhooth tha.

**Ant mein** taiyaar function `fit(p, q)` ko un saare matches par chalao jinhone best sample ko vote diya. Wo in matches ka least-squares $H$ deta hai, sahi sign ke saath. Is naye $H$ ke votes niyam 3 se gino.

**`elect_matrix(first, second, samples, limit, flat, miss, asks)` likho.** `first` aur `second` ki shape `(n, 2)` hai, `samples` ki shape `(s, 4)` jisme row numbers 0 se hain, aur `asks` ki shape `(k, 2)`. Paanch cheezein return karo: best sample ka number, **1 se ginkar**; kitne samples dekhe gaye; best sample ke votes; naye $H$ ke votes; aur naye $H$ se `asks` ke spots $(a/c,\ b/c)$, shape `(k, 2)`.

Agar har sample chhod diya gaya, to koi best nahi: 0, samples ki ginti, 0, 0, aur spots ke liye zeros return karo. Inputs ko mat badalna.
