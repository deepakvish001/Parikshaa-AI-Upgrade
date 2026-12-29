Us multi-head attention step mein **bugs dhoondho** jahan har word sirf peeche dekh sakta hai. Ek head mein sahi tha; 4 heads mein galat hai.

**`attend` ko** aise kaam karna chahiye. `x` ka shape `(T, D)` hai. `wq`, `wk`, `wv`, `wo` ka shape `(D, D)`. `heads` heads ki ginti $H$ hai, jo $D$ ko divide karti hai; $d = D / H$.

**1.** $Q = x W_q$, $K = x W_k$, $V = x W_v$, har ek `(T, D)`.

**2.** Head $h$, 0 se gina, $Q$, $K$, $V$ ke columns $h d$ se $h d + d - 1$ leta hai: tukde $Q_h$, $K_h$, $V_h$, har ek `(T, d)`.

**3.** Har head mein word $i$ sirf words $j \le i$ dekhta hai, khud samet, scores ke saath

$$s_{i,j} = \frac{Q_h[i] \cdot K_h[j]}{\sqrt{d}}$$

**4.** Word $i$ ke weights un $j$ par uske scores ka softmax hain. Word $i$ ke liye head $h$ ka jawab rows $V_h[j]$ guna unke weights ka sum hai.

**5.** Joined table ki row $i$ mein word $i$ ke head 0 ke jawab hain, phir head 1 ke, aur aage. Result ye `(T, D)` table guna $W_o$ hai.

**Kya dikhta hai.** Ek head mein har number sahi. Zyada heads mein shape sahi, numbers nahi. **Aakhri** word badlo to pehle ke word ka result badalta hai, jo kabhi nahi hona chahiye. Ek repair se ye band hua, phir bhi numbers nahi mile.

**Jo bhi galat hai dhoondho aur `attend(x, wq, wk, wv, wo, heads)` theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
