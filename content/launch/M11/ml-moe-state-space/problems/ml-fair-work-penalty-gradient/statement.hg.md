Router ko akela chhod do to wo jaldi hi har sawaal ek hi tutor ko bhejne lagta hai. Wo tutor zyada seekhta hai, behtar dikhta hai, aur use aur bhi sawaal milte hain. Ise rokne ke liye training loss mein ek **fair work penalty** jodi jaati hai.

Batch mein `n` jagah hain aur `E` tutor. `S` ki row $i$ mein jagah $i$ ke router scores hain. Kuch jagah sirf bharne ke liye hain: `real[i]` asli sawaal ke liye 1 hai aur bharti ke liye 0. Bharti **kahin nahi** gini jaati. $N$ asli sawaalon ki ginti hai.

- $p_{ie}$ row $i$ ka softmax hai, saare tutors par.
- $f_e$ un asli sawaalon ka hissa hai ($N$ mein se) jinka sabse bada score tutor $e$ par hai. Agar kai tutors ka score sabse bada ho, to sawaal **sabse chhote number** wale ka gina jaata hai.
- $\bar{p}_e$ asli sawaalon par $p_{ie}$ ka mean hai.

$$L = \text{weight} \cdot E \cdot \sum_{e} f_e \, \bar{p}_e$$

Router har score ke hisaab se $L$ ke gradient se seekhta hai. Hisse $f_e$ ginti se aate hain, aur ginti ki koi kaam ki slope nahi hoti, isliye unhe **fixed numbers** maana jaata hai:

$$G_{ie} = \frac{\partial L}{\partial S_{ie}}, \quad f \text{ held fixed}$$

**`fair_work(S, real, weight)` likho.** `S` ki shape (n, E) hai, `real` ki shape (n,) jisme 0 aur 1 hain. $L$ aur shape (n, E) wala `G` return karo. Bharti wali jagahon par `G` ki rows 0 hain. Agar ek bhi asli sawaal nahi, to $L$ 0 hai aur poora `G` bhi.

Scores hazaaron mein ho sakte hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
