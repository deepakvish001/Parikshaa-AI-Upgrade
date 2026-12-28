Film ke subtitles likhne wala ek network lambe sentences mein galti karta hai: aakhri word tak aate aate lagta hai ki pehle words kho gaye. Team naapna chahti hai ki aakhri state har pichhli state par ab bhi kitni zor se tiki hai.

Network ek plain recurrent network hai, jisme words aur states rows hain:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

0 se $T$ tak ke har lag $l$ ke liye, aakhri state ke un sab slopes ka matrix lo jo $l$ step pehle wali state ke hisaab se hain, aur uska **size**, yaani uski squared entries ke sum ka square root (Frobenius norm):

$$S_l = \left\| \frac{\partial h_T}{\partial h_{T-l}} \right\|, \quad \|A\| = \sqrt{\sum_i \sum_j A_{ij}^2}$$

Lag 0 par matrix identity hai, isliye $S_0 = \sqrt{k}$. $\tanh(z)$ ka slope $1 - \tanh(z)^2$ hai.

**`memory_reach(X, h0, W, U, b, floor)` likho.** Ise ek sentence milta hai: `X` hai `(T, d)`, `h0` hai `(k,)`, `W` hai `(d, k)`, `U` hai `(k, k)`, `b` hai `(k,)`, aur `floor` 0 se bada ek number hai. Do cheezein return karo: sizes $S_0, S_1, \dots, S_T$ ka `T + 1` lambai ka array, aur wo **sabse chhota** lag jiska size `floor` se **strictly kam** ho, ya `-1` agar aisa koi nahi. Size girne ke baad phir badh sakta hai; usse jawab nahi badalta. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. `T` 3000 tak ho sakta hai, isliye har lag ke liye shuru se ginna bahut dheema hai.
