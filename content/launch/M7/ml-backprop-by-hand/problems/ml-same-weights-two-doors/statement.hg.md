Indore ke ek hostel mein ek front door aur ek mess door hai. Har door guzarne wale insaan ke `d` numbers naapta hai. **Wahi ek** layer dono doors ko padhti hai, aur insaan ek hi ho to uske outputs paas paas hone chahiye.

`A` ki row `i` wo hai jo front door ne naapa aur `B` ki row `i` wo jo mess door ne naapa. Dono ka shape `(n, d)` hai. Layer ke weights `W` ka shape `(d, m)` hai aur bias `b` ka shape `(m,)`:

$$U = \tanh(A W + b), \quad V = \tanh(B W + b)$$

Number $q_i$ pair $i$ ke dono outputs ke beech ki squared distance hai, yaani `m` outputs par $(U_{ij} - V_{ij})^2$ ka sum. Har pair ka ek pull $s_i$ hai, jo shape `(n,)` ke array `pull` mein hai: ek hi insaan ho to positive, do alag log hon to negative, aur uska size batata hai ki pair kitna zaroori hai. Loss hai

$$L = \frac{1}{n} \sum_{i=1}^{n} s_i \cdot q_i$$

$\tanh(z)$ ka slope $1 - \tanh(z)^2$ hai.

**`shared_step(A, B, W, b, pull)` likho.** Loss $L$, shape `(d, m)` ka gradient `dW` aur shape `(m,)` ka gradient `db` return karo. Har entry batati hai ki `W` ya `b` ki wahi ek entry badhne par $L$ kitni tezi se badhta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
