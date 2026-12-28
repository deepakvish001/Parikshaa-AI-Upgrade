Travel desk ke paas naya helper hai par wo use abhi asli logon par nahi aazmana chahta. Uske paas **purane** helper ki `E` logged trips hain. **Naya** helper un par kitna achha hota?

Trip steps ki ek row hai. Step $t$ (0 se) par log mein situation `state`, purane helper ka chuna tool (`action`), wo chance `logged` jisse usne wo tool chuna, aur step ke points `reward` hain. Naya helper ek table hai: `policy[s, a]` situation `s` mein tool `a` chunne ka uska chance hai.

**Weights.** Trip $i$ ke liye step $t$ tak ka product hai

$$\rho_{i,t} = \prod_{k=0}^{t} \frac{\text{policy}[s_{i,k}, a_{i,k}]}{\text{logged}_{i,k}}$$

Weight yahi product hai, `clip` par kata hua: $w_{i,t} = \min(\text{clip}, \rho_{i,t})$. Kaatna sirf step $t$ par istemal ke liye hai; product khud **bina kate** aage chalta hai. Jo trip khatam ho chuki, wo baad ke sab steps mein apna **aakhri** weight rakhti hai, reward 0 ke saath.

**Score.** $T$ sabse lambi trip ki lambai hai aur $\gamma$ discount `gamma` hai,

$$V = \sum_{t=0}^{T-1} \gamma^t \cdot \frac{\sum_i w_{i,t}\, r_{i,t}}{\sum_i w_{i,t}}$$

**Bharosa.** Har step par sach mein ginne laayak trips ki ginti hai

$$N_t = \frac{(\sum_i w_{i,t})^2}{\sum_i w_{i,t}^2}$$

Yahan $r_{i,t}$ step $t$ par trip $i$ ka reward hai, aur $i$ wale saare sums sab `E` trips par hain. Kisi step ke saare weights bilkul 0 hon to wo step $V$ mein 0 jodta hai aur uska $N_t$ 0 hai.

**`score_new(policy, lens, state, action, logged, reward, gamma, clip)` likho.** `lens` mein har trip ki lambai hai; steps ke chaar arrays flat hain, ek trip ke baad doosri. Teen numbers return karo: purane helper ka apna score (trips par $\sum_t \gamma^t r_{i,t}$ ka saada mean), $V$, aur steps $0$ se $T-1$ mein sabse chhota $N_t$. Inputs ko mat badalna.

Numbers formula ke hisaab se exact hain: $10^{-400}$ jaisa weight chhota hai par 0 nahi, aur wo phir bhi kisi step ka faisla kar sakta hai.
