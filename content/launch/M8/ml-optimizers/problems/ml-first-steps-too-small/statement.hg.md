Ek training rule har weight ke liye do running averages rakhta hai: gradients ka $m$ aur unke squares ka $v$. Dono 0 se shuru hote hain. Step $t = 1, 2, 3, \dots$ mein us weight ka gradient $g_t$ ho to:

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) g_t^2$$

0 se shuru hone ke kaaran dono pehle bahut chhote hote hain: ek step ke baad $m_1$ mein gradient ka sirf $1 - \beta_1$ hissa hota hai. Isliye har ek ko uske hisse se divide karte hain, aur weight itna hilta hai:

$$w_t = w_{t-1} - \eta \frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon} \qquad \hat m_t = \frac{m_t}{1 - \beta_1^t} \qquad \hat v_t = \frac{v_t}{1 - \beta_2^t}$$

Chhota number $\epsilon$ root ke **baad** judta hai. Agle step mein jaane wale $m$ aur $v$ bina correction ke hi rehte hain.

Team ye bhi poochhti hai: in do divisions ke **bina** pehle `k` steps kitne lambe hote? Step $t$ ke liye ye saare weights par length hai:

$$s_t = \sqrt{\sum_i \left( \eta \frac{m_{t,i}}{\sqrt{v_{t,i}} + \epsilon} \right)^2}$$

**`train(w, grads, lr, beta1, beta2, eps, k)` likho.** `w` mein `d` shuruaati weights hain. `grads` ka shape `(T, d)` hai: row 0 step 1 ka gradient hai. `lr` yaani $\eta$. Do arrays return karo: divisions ke **saath** saare `T` steps ke baad ke weights, shape `(d,)`, aur $s_1, \dots, s_k$, shape `(k,)`. Gradients diye hue hain, isliye dono hisse wahi averages use karte hain. Inputs ko mat badalna.
