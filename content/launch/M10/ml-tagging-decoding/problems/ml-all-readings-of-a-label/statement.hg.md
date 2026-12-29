CTC me ek label ki log probability nikaalo: un **saare** frame paths ki kul chance jo us label ki tarah padhe jaate hain.

Awaaz $T$ chhote frames me kati hai. Har frame ke liye model $K$ symbols me se har ek ki log chance deta hai. Symbol `0` yaani **khamoshi**; symbols `1` se `K-1` aawazein hain. Frame path har frame ke liye ek symbol chunta hai. Use padhne ke liye, barabar padosiyon ka har run ek symbol ban jaata hai, phir saari khamoshiyan hata di jaati hain. To `1 1 0 1 2 2` padha jaata hai `1 1 2`, aur `1 1 1 2 2 0` padha jaata hai `1 2`.

Un saare paths $\pi$ par jo theek label ki tarah padhe jaate hain:

$$\log P = \log \sum_{\pi\ \text{read as label}} \; \prod_{t=1}^{T} p_t(\pi_t)$$

**`label_log_chance(logp, label)` likho.** `logp` ki shape `(T, K)` hai aur usme natural logs $\log p_t(k)$ hain; ye round kiye hue hain, isliye row ka jod theek 1 na bhi ho: jaise diye hain waise lo. `label` aawazon ka 1-D integer array hai, khaali bhi ho sakta hai. $\log P$ (natural log) return karo, ya `-np.inf` jab `T` frames ka koi path label ki tarah na padha jaaye.

$P$ khud float ke liye bahut chhota ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program minus infinity ke liye `impossible` print karta hai.
