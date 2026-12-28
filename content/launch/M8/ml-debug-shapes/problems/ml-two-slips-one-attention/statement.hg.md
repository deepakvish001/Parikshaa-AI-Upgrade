Ek lab chhota sa model likhti hai jo cricket ki balls par comment karta hai, ek word ke baad ek. Uska attention step ek head ke saath haath se check hua tha. Phir heads 4 ho gaye aur comments bakwaas ban gaye.

**`attend` ko kya karna chahiye.** `x` ki shape `(T, D)` hai: `T` words, har ek ke `D` numbers. `wq`, `wk`, `wv`, `wo` ki shape `(D, D)` hai. `heads` yaani heads ki ginti $H$, jo $D$ ko poora divide karti hai; maano $d = D / H$.

**1.** $Q = x W_q$, $K = x W_k$, $V = x W_v$, har ek ki shape `(T, D)`.

**2.** Head $h$, 0 se gina hua, $Q$, $K$ aur $V$ ke columns $h d$ se $h d + d - 1$ ka maalik hai. In tukdon ko $Q_h$, $K_h$, $V_h$ kaho, har ek ki shape `(T, d)`.

**3.** Har head mein word $i$ sirf words $j \le i$ ko dekhta hai, khud ko bhi, in scores ke saath

$$s_{i,j} = \frac{Q_h[i] \cdot K_h[j]}{\sqrt{d}}$$

**4.** Word $i$ ke weights un $j$ par uske scores ka softmax hain. Word $i$ ke liye head $h$ ka jawab rows $V_h[j]$ ka, apne weights se multiply hokar, jod hai: $d$ numbers.

**5.** Jodi hui table ki row $i$ mein word $i$ ke jawab hain, head 0 ka, phir head 1 ka, aur aage: $D$ numbers. Result yahi `(T, D)` table times $W_o$ hai.

**Kya dikh raha hai.** Ek head ke saath har number sahi hai. Zyada heads ke saath shape ab bhi sahi hai par numbers nahi. **Aakhri** word badalne se us se pehle aane wale kisi word ka result badal jaata hai, jo kabhi nahi hona chahiye. Saathiyon ko ek marammat mili jo ise rok deti hai, phir bhi numbers nahi mile.

Program chalta hai. **Jo kuch bhi galat hai sab dhoondo aur `attend(x, wq, wk, wv, wo, heads)` ko theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
