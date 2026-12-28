Ek microphone train ke naam ki awaaz ko $T$ chhote frames mein kaatta hai. Har frame ke liye model $K$ symbols mein se har ek ka log chance deta hai. Symbol `0` ka matlab hai **silence**; symbols `1` se `K-1` awaazein hain.

Ek frame path har frame ke liye ek symbol chunta hai. Use aise padha jaata hai: pehle barabar padosiyon ka har jhund ek symbol ban jaata hai, phir saare silence hata diye jaate hain. Isliye `1 1 0 1 2 2` ko `1 1 2` padha jaata hai, aur `1 1 1 2 2 0` ko `1 2`.

Sahi label hamein pata hai, par ye nahi ki kaunsa frame kis awaaz ka hai. Isliye hamein label ka chance un **saare** paths $\pi$ par chahiye jo theek yahi label padhe jaate hain:

$$\log P = \log \sum_{\pi\ \text{read as label}} \; \prod_{t=1}^{T} p_t(\pi_t)$$

**`label_log_chance(logp, label)` likho.** `logp` ka shape `(T, K)` hai aur usme natural logs $\log p_t(k)$ hain; wo round kiye hue hain, isliye row ka jod theek 1 nahi bhi ho sakta: jaise diye hain waise hi lo. `label` awaazon ka 1-D integer array hai, khaali bhi ho sakta hai. $\log P$ (natural log) return karo, ya `-np.inf` jab `T` frames ka koi path ye label nahi padha jaata.

$P$ khud float ke liye bahut hi chhota ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program minus infinity ke liye shabd `impossible` print karta hai.
