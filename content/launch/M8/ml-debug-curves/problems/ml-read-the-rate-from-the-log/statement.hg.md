Us code mein **bug dhoondho** jo run ke log se uska learning rate aur momentum wapas nikaalta hai.

$T$ steps aur $m$ weights wale run ke log mein weights $w_0, w_1, \dots, w_T$ aur gradients $g_0, \dots, g_{T-1}$ hain, har ek ki ek row. $g_t$, $w_t$ par napa gaya, $w_{t+1}$ wale step se theek pehle. Shuru mein velocity $v_0 = 0$:

$$v_{t+1} = \mu \, v_t + g_t, \qquad w_{t+1} = w_t - \text{lr} \cdot v_{t+1}$$

Log round kiya hua hai, to koi jodi bilkul fit nahi hoti. Moves $d_t = w_{t+1} - w_t$ ($t \ge 0$) aur $d_{-1} = 0$ (pehle se pehle koi move nahi) lo, to rule kehta hai $d_t = \mu \, d_{t-1} - \text{lr} \cdot g_t$. Jodi ka **misfit** hai

$$\sum_{t=0}^{T-1} \left\| d_t - \mu \, d_{t-1} + \text{lr} \cdot g_t \right\|^2$$

**`read_run(W, G)` ko** wo jodi `lr`, `mu` return karni chahiye jiska misfit **saare** $T$ steps aur saare $m$ weights par sabse kam ho. `W` ka shape `(T + 1, m)`, `G` ka `(T, m)`. Dono jawab koi bhi real numbers ho sakte hain: unhe round ya clip mat karo. Inputs ko mat badalna.

**Log kya dekhte hain.** Gradient hamesha same rahe to dono numbers theek padhe jaate hain. Har step par badle to rate kai guna bada aa sakta hai, ya momentum zero se neeche. Sabse chhote logs bhi bahut galat aate hain.

**Dhoondho kya galat hai aur `read_run` theek karo.**
