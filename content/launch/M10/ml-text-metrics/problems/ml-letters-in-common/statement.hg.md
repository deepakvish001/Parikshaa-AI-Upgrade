Students Hindi gaanon ki lines English letters mein type karte hain. Ek likhta hai `dhire`, doosra `dheere`: koi word barabar nahi, par zyada tar letters wahi hain. Isliye hum words nahi, letters ke chhote tukde milate hain.

Ek **sahi** line hai aur `k` **tries**. Pehle har line se **saare spaces hata do**, isliye ek tukda do words ki seema ke paar bhi ja sakta hai. **Order** $n$ ka tukda yaani $n$ letters jo ek doosre ke bagal mein hain; $L$ letters ki line mein $n \le L$ hone par $L - n + 1$ tukde hote hain.

Ek try aur 1 se `top` tak har order $n$ ke liye:

- Agar sahi line ya try mein $n$ se kam letters hon, to is try ke liye ye order **chhod diya** jaata hai.
- Warna $c_n$ common tukdon ki ginti hai: jo tukda ek line mein $x$ baar aur doosri mein $y$ baar hai, wo $\min(x, y)$ baar gina jaata hai. Tab $P_n$ yaani $c_n$ divided by try ke tukdon ki ginti, aur $R_n$ yaani $c_n$ divided by sahi line ke tukdon ki ginti.

Maan lo $K$ bache hue orders ka set hai. Pehle mean lo, phir diye hue $\beta$ se ek hi baar jodo:

$$P = \frac{1}{|K|} \sum_{n \in K} P_n, \quad R = \frac{1}{|K|} \sum_{n \in K} R_n, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Agar $P = R = 0$ ho, ya try khaali hone se koi order na bache, to $F = 0$.

**`spelling_scores(truth, tries, top, beta)` likho.** `truth` ek string hai aur `tries` strings ki list, sab mein spaces abhi maujood hain. Har try ka $F$ kram se return karo.
