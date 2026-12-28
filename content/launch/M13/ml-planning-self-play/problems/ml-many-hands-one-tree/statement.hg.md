Ek school team hamara board game **Pagdandi** chitthi se khelti hai. `K` dost **ek hi** notebook mein milkar aage ki chaalein padhte hain; notebook positions ka ek tree hai. Position `0` abhi board par hai. Dono players baari baari chalte hain, isliye har chaal ke saath chalne wala badal jaata hai. Nayi position ko jaanchna dheema kaam hai: use teacher karti hain, aur wo ek baar mein `K` positions tak **ek saath** dekh leti hain. Isliye doston ko alag alag positions laani chahiye.

Position `u` ki chaalein positions `first[u]`, `first[u] + 1`, … par le jaati hain, kul `kids[u]`. Agar `kids[u]` 0 hai, to wahan game khatam hai. `prior[c]` us chaal ka pehla andaaza hai jo `c` par le jaati hai. `value[u]`, $-1$ se $1$ tak, wo hai jo teacher `u` ke baare mein kahengi: ye position **`u` par chalne wale player ke liye** kitni achhi hai. Ek player ka faayda doosre ka utna hi nuksaan hai.

Position *open* hai jab uski chaalein dekhi ja sakti hain. Shuru mein sirf position 0 open hai, aur kisi chaal ki koi visit nahi.

**Ek round.** Dost ek ke baad ek chalte hain, teacher ke kuch bhi kehne se pehle. Har dost position 0 se shuru karta hai aur jab tak position open hai, sabse bade score wali chaal leta hai

$$\frac{W}{N} + c \cdot \text{prior} \cdot \frac{\sqrt{1 + \sum N}}{1 + N}$$

yahan $N$ is chaal ki visits ki ginti hai, $W$ un results ka sum jo unhone **yahan chunne wale player ko** diye, aur $\sum N$ is position ki saari chaalon par hai. $N$ 0 ho to $W / N$ 0 hai. Best se `1e-9` ke andar ke scores barabar hain, aur unmein se pehli chaal li jaati hai.

Agle dost ko kahin aur bhejne ke liye dost apni li hui har chaal par ek **nishaan** lagata hai. Saare nishaan round khatam hone tak rehte hain. Kisi position par jo bhi chun raha ho, uske liye chaal par ek nishaan bilkul us chaal ki `L` aur visits jaisa dikhta hai, **sab ki sab haari hui** (chunne wale ke liye result $-1$).

Dost us pehli position par rukta hai jo open nahi hai. Agar is round ka koi aur dost wahan pehle hi ruk chuka hai, to uska chalna **bekaar** gaya: usse na visit milti hai na result, par uske nishaan bhi round ke ant tak rehte hain.

**Round ka ant.** Saare nishaan mita diye jaate hain. Phir har walk jo bekaar nahi gayi, apni aakhri position ki teacher wali value ghar laati hai: raaste ki har chaal ko ek asli visit aur ek asli result milta hai, us player ki nazar se jisne wo chaal chuni. Aakhri position open ho jaati hai, agar wahan game khatam nahi hai.

**`read_ahead(first, kids, prior, value, rounds, hands, lost, c)` likho**; `hands` hi `K` hai aur `lost` hi `L`. Saare rounds ke baad teen cheezein return karo: position 0 ki har chaal ki asli visits, unke mean results $W / N$ (bina visit ke 0), aur bekaar gayi walks ki ginti.
