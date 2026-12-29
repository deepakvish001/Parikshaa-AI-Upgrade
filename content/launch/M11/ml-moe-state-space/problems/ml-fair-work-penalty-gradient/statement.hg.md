Mixture-of-experts router ka load-balancing loss aur uska gradient nikaalo. Ye router ko har sawaal ek hi tutor ko bhejne se rokta hai.

Batch me `n` jagahen aur `E` tutors hain. `S` ki row $i$ me jagah $i$ ke router scores hain. `real[i]` asli sawaal ke liye 1 aur bharti ke liye 0 hai. Bharti **kahin nahi** ginti. $N$ asli sawaalon ki ginti hai.

- $p_{ie}$ row $i$ ka saare tutors par softmax hai.
- $f_e$, $N$ asli sawaalon ka wo hissa hai jinka sabse bada score tutor $e$ par hai. Kai tutors ka sabse bada score barabar ho to sawaal **sabse chhote number** wale ka gina jaata hai.
- $\bar{p}_e$ asli sawaalon par $p_{ie}$ ka mean hai.

$$L = \text{weight} \cdot E \cdot \sum_{e} f_e \, \bar{p}_e$$

Router har score ke saapeksh $L$ ke gradient se seekhta hai. Shares $f_e$ ginti se aate hain, jiska koi kaam ka slope nahi, isliye unhe **fixed numbers** maana jaata hai:

$$G_{ie} = \frac{\partial L}{\partial S_{ie}}, \quad f \text{ held fixed}$$

**`fair_work(S, real, weight)` likho.** `S` ki shape (n, E) hai, `real` ki (n,) jisme 0 aur 1. **$L$ aur `G` return karo**, `G` ki shape (n, E). Bharti wali jagahon par `G` ki rows 0 hain. Koi asli sawaal hi na ho to $L$ 0 hai aur poora `G` bhi.

Scores hazaaron me ho sakte hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
