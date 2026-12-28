Ek weight metre mein naapa jaata hai. Tab uska gradient "loss prati metre" hai, isliye `rate · gradient` koi lambai hai hi nahi, aur weight ko centimetre mein likhte hi sahi rate badal jaata hai. Team ko aisa rule chahiye jiska step khud ek lambai ho.

Har weight ke liye rule do running averages rakhta hai, dono shuru mein 0: **gradients** ke squares ka $E$ aur **steps** ke squares ka $D$. Step $t$ mein gradient $g_t$ ho to move ye hai:

$$\Delta_t = -\frac{\sqrt{D_{t-1} + a}}{\sqrt{E_t + b}} \, g_t \qquad w_t = w_{t-1} + \Delta_t$$

aur averages ye hain:

$$E_t = \rho E_{t-1} + (1 - \rho) g_t^2 \qquad D_t = \rho D_{t-1} + (1 - \rho) \Delta_t^2$$

Indices par dhyaan do: move nikalte samay $E$ mein is step ka gradient aa chuka hai, aur $D$ mein sirf **pehle ke** moves hain. Chhote numbers $a$ aur $b$ roots ke andar hain. Ye do alag numbers hain kyunki inke units do hain: $a$ lambai ka square hai, $D$ jaisa, aur $b$ gradient ka square hai, $E$ jaisa.

**`train(w, grads, rho, a, b)` likho.** `w` mein `d` shuruaati weights hain aur `grads` ka shape `(T, d)` hai: row 0 step 1 ka gradient hai. `rho` yaani $\rho$. `(d,)` shape ke do arrays return karo: saare `T` steps ke baad ke weights, aur har weight ki **chali hui doori**, $\sum_t |\Delta_t|$. Inputs ko mat badalna.
