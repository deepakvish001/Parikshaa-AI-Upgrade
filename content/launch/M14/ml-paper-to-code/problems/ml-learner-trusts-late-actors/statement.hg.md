Kai actors policy ki thodi purani copy se khelte hain, jabki ek learner use lagataar behtar karta rehta hai. Neeche ka section, jo is problem ke liye likha gaya hai, actors ke jama kiye data ko theek karta hai. Text padhkar use banao.

### Setup

Ek batch mein $B$ actors hain aur har ek $T$ steps khelta hai. Step $t = 0, \ldots, T - 1$ par actor ek state dekhta hai jiska value estimate $V_t$ hai, action $a_t$ leta hai, reward $r_t$ paata hai aur flag `done`, jo 1 hai jab isi step ne **episode khatam kiya**. Uske turant baad actor naya episode shuru karta hai, steps ki usi line ke andar. $V_T$, yaani aakhri step ke baad wali state ka estimate, `boot` mein diya hai. Behaviour policy $\mu$ actor ke logits ka softmax hai; target policy $\pi$ learner ke logits ka softmax hai. Har actor alag chalta hai, isliye neeche uska index nahi likha.

### Method

**Weights.** Liye gaye action par dono policies ka ratio do levels par kaata jaata hai:

$$\rho_t = \min\left(\bar\rho,\ \frac{\pi(a_t)}{\mu(a_t)}\right), \qquad c_t = \min\left(\bar c,\ \frac{\pi(a_t)}{\mu(a_t)}\right)$$

Logits ka size 1000 tak ho sakta hai, isliye kaatne tak probabilities ke logarithm mein kaam karo.

**Discount.** Step $t$ par `done` 0 ho to $\gamma_t = \gamma$, aur 1 ho to $\gamma_t = 0$. Yahi ek niyam neeche ke har formula mein chalta hai.

**Targets.** Ek step ka temporal difference hai

$$\delta_t = \rho_t \cdot (r_t + \gamma_t \cdot V_{t+1} - V_t)$$

aur step $s$ ki value ka target hai

$$v_s = V_s + \sum_{t=s}^{T-1} \left(\prod_{i=s}^{t-1} \gamma_i \cdot c_i\right) \cdot \delta_t$$

Khaali product 1 hai. Product $t$ se **pehle** ruk jaata hai: kisi step ka weight $c_t$ sirf uske baad wali cheezon par lagta hai.

**Policy step.** $v_T = V_T$ lekar, advantage agli state ke naye **target** se banta hai:

$$A_s = \rho_s \cdot (r_s + \gamma_s \cdot v_{s+1} - V_s)$$

Loss $L = -\sum_s A_s \cdot \log \pi(a_s)$ hai, sab steps aur actors par joda hua, aur $A_s$ ko ek fixed number maana jaata hai.

### Kya report hota hai

Targets $v$, advantages $A$, aur learner ke logits ke hisaab se $L$ ka gradient.

**Teen functions likho.** `log_prob(logits, actions)` ko shapes `(T, B, K)` aur `(T, B)` milte hain aur wo har action ki log-probability return karta hai, shape `(T, B)`. `vtrace(log_pi, log_mu, rewards, done, values, boot, gamma, rho_bar, c_bar)` $v$ aur $A$ return karta hai, dono ka shape `(T, B)`; `boot` ka shape `(B,)` hai. `logit_grad(logits, actions, adv)` gradient return karta hai, shape `(T, B, K)`. Inputs ko mat badalna.
