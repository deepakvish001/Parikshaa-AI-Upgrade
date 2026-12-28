**Interviewer:** "Ye mera kai heads wala attention hai. Shapes sahi hain aur ye kabhi crash nahi hota. Ek head par har number sahi hai. Do ya zyada heads par numbers galat hain, aur mujhe wajah nahi dikhti. Ise theek karo."

Ise **ye karna chahiye**. Ek sentence mein `n` words hain, har ek $X$ mein `d` numbers ki row hai. Pehle

$$Q = X W_q, \quad K = X W_k, \quad V = X W_v$$

Kul `heads` heads hain aur har ek ke paas $s = d / \text{heads}$ columns hain: head 0 ke paas $Q$, $K$ aur $V$ ke columns 0 se $s-1$, head 1 ke paas agle $s$ columns, aur aise hi aage. Head sirf apne columns $Q_h$, $K_h$, $V_h$ leta hai aur nikalta hai

$$O_h = \text{softmax}\left(\frac{Q_h K_h^{\top}}{\sqrt{s}}\right) V_h$$

jahan softmax har row ko aise positive hisson mein badalta hai jinka jod 1 ho. Har word har word ko dekh sakta hai. Tables $O_0, O_1, \ldots$ isi kram mein saath saath rakhi jaati hain aur `(n, d)` ki table $O$ banti hai. Jawab $O W_o$ hai.

"Ek baat aur dikhi. Maine do heads liye aur $W_o$ ko identity matrix banaya, taaki output ke pehle aadhe columns sirf head 0 banaye. Phir maine ek word ko sirf head 1 ke columns mein badla. Output ka pehla aadha bhi badal gaya."

**`many_readers(x, wq, wk, wv, wo, heads)` ko theek karo.** `x` ka shape `(n, d)` hai, chaaron matrices ka shape `(d, d)` hai, aur `heads` se `d` poora divide hota hai. `(n, d)` ka jawab return karo. Inputs ko mat badalna. Taiyaar function `softmax` sahi hai.

Starter mein poora toota hua program hai. Galti ek se zyada ho sakti hai.
