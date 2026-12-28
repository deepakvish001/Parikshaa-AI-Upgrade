Ek cycle stand kiraye par cycles deta hai, aur ek chhota model batata hai ki har ghante kitni cycles jaayengi. Mahine ka sabse achha run disk par hai, par uska **learning rate** aur **momentum** kisi ne nahi likha. Sirf log bacha hai.

$T$ steps aur $m$ weights wale run ke log mein weights $w_0, w_1, \dots, w_T$ hain (har ek ki ek row) aur gradients $g_0, \dots, g_{T-1}$ hain. Row $g_t$ ko $w_t$ par naapa gaya tha, theek us step se pehle jo $w_{t+1}$ tak le jaata hai. Run velocity $v_0 = 0$ se shuru hua aur har step mein ye rule chala:

$$v_{t+1} = \mu \, v_t + g_t, \qquad w_{t+1} = w_t - \text{lr} \cdot v_{t+1}$$

Log round kiya hua hai, isliye koi pair us par poora fit nahi baithta. Log ki har move ko rule mein waise hi rakho: $t \ge 0$ ke liye $d_t = w_{t+1} - w_t$, aur $d_{-1} = 0$ kyunki pehli move se pehle koi move nahi thi. Tab rule kehta hai $d_t = \mu \, d_{t-1} - \text{lr} \cdot g_t$. Ek pair ka **misfit** ye hai:

$$\sum_{t=0}^{T-1} \left\| d_t - \mu \, d_{t-1} + \text{lr} \cdot g_t \right\|^2$$

**`read_run(W, G)` ko** wo pair `lr`, `mu` return **karna chahiye** jiska misfit **saare** $T$ steps aur saare $m$ weights par sabse kam ho. `W` ka shape `(T + 1, m)` hai aur `G` ka `(T, m)`. Dono jawab koi bhi real number ho sakte hain: unhe round mat karo, kisi range mein mat kaato. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Jis run ka gradient poore samay ek jaisa rehta hai, uske dono numbers tool theek padhta hai. Gradient har step par badle to wo kai guna bada rate bata deta hai, ya zero se neeche ka momentum. Sabse chhote logs par bhi jawab bahut door hota hai.

Program chalta hai. **Galti dhoondo aur `read_run` ko theek karo.**
