Adam se train karo, aur ye bhi batao ki bias correction ke **bina** pehle `k` steps kitne lambe hote.

Har weight apne gradients ka average $m$ aur unke squares ka $v$ rakhta hai, dono 0 se shuru. Step $t = 1, 2, 3, \dots$ mein:

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) g_t^2$$

0 se shuru hone ke kaaran dono pehle chhote hote hain, isliye har ek ko uske rakhe hisse se divide karte hain:

$$w_t = w_{t-1} - \eta \frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon} \qquad \hat m_t = \frac{m_t}{1 - \beta_1^t} \qquad \hat v_t = \frac{v_t}{1 - \beta_2^t}$$

$\epsilon$ root ke **baad** judta hai. Agle step mein jaane wale $m$, $v$ bina correction ke rehte hain.

Dono divisions ke bina, saare weights par step $t$ ki length hoti

$$s_t = \sqrt{\sum_i \left( \eta \frac{m_{t,i}}{\sqrt{v_{t,i}} + \epsilon} \right)^2}$$

**`train(w, grads, lr, beta1, beta2, eps, k)` likho.** `w` mein `d` shuru ke weights hain. `grads` `(T, d)` hai, row 0 step 1 ka gradient. `lr` $\eta$ hai. Divisions ke **saath** saare `T` steps ke baad ke weights, shape `(d,)`, aur $s_1, \dots, s_k$, shape `(k,)`, return karo. Dono same averages use karte hain. Inputs ko mat badalna.
