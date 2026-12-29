Us tool mein **bug dhoondho** jo `k` saved training logs ko `k` settings (learning rate aur momentum) se milata hai. Runs aur settings 0 se gine jaate hain.

**1.** Loss $f(w) = \frac{1}{2} \sum_j a_j w_j^2$ hai. Har run same $w$ se, velocity $v = 0$ ke saath shuru hota hai. Learning rate $\eta$ aur momentum $\beta$ ke saath ek step hai

$$v \leftarrow \beta v + a \odot w, \qquad w \leftarrow w - \eta v$$

($\odot$ number by number multiply karta hai). Log ki entry 0 pehle step se **pehle** ka loss hai, entry $s$ $s$ steps ke baad ka.

**2.** Same length ke asli log $L$ aur replay kiye $S$ ki doori, $\ln$ natural log lekar aur $10^{-12}$ se chhota har loss pehle $10^{-12}$ karke:

$$\text{dist} = \sum_s (\ln L_s - \ln S_s)^2$$

**3.** `match_runs(dist)` ko `(k, k)` shape ki table `dist` milti hai: row $r$ ek run, column $c$ ek setting. Wo `pick` return karta hai, jahan `pick[r]` run $r$ ki setting hai. **Har setting theek ek run ki hai**, aur saare runs par `dist[r, pick[r]]` ka **sum** jitna ho sake chhota hona chahiye.

**4.** `1e-9` se paas wale sums barabar hain. Tab dictionary order mein pehle aane wali list do: sabse chhota `pick[0]`, phir sabse chhota `pick[1]`, aur aage.

**Kya dikhta hai.** Distances sahi hain aur koi setting do baar use nahi hoti. Lekin wahi logs doosre order mein dein to unhe doosri settings milti hain, aur haath se aksar chhote sum wali matching mil jaati hai.

**Dhoondho kya galat hai aur `match_runs` theek karo.** Uska input mat badalna. Baaki program sahi hai.
