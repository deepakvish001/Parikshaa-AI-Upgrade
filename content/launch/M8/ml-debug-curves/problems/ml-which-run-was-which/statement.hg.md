Ek chai lab ne wahi chhota grading model `k` baar train kiya, har baar alag setting se: ek learning rate aur ek momentum. Saare `k` logs bach gaye, par file ke naam kho gaye. Ek tool har setting ko phir se chala kar batata hai ki kaunsa log kis setting ka hai.

**Tool ko kya karna chahiye.** Runs aur settings 0 se gine jaate hain.

**1.** Loss $f(w) = \frac{1}{2} \sum_j a_j w_j^2$ hai. Har run usi $w$ se shuru hota hai, velocity $v = 0$ ke saath. Learning rate $\eta$ aur momentum $\beta$ wali setting ka ek step hai

$$v \leftarrow \beta v + a \odot w, \qquad w \leftarrow w - \eta v$$

jahan $\odot$ number se number multiply karta hai. Log ki entry 0 pehle step se **pehle** ka loss hai, entry $s$ un $s$ steps ke baad ka.

**2.** Barabar lambai ka asli log $L$ aur dobara chalaya hua $S$ itni doori par hain; $\ln$ natural logarithm hai aur $10^{-12}$ se chhota har loss pehle $10^{-12}$ kar diya jaata hai:

$$\text{dist} = \sum_s (\ln L_s - \ln S_s)^2$$

**3.** `match_runs(dist)` ko `(k, k)` shape ki table `dist` milti hai: row $r$ ek run hai, column $c$ ek setting. Wo list `pick` return karta hai, jahan `pick[r]` run $r$ ki setting hai. **Har setting theek ek run ki hai**, aur sab runs par `dist[r, pick[r]]` ka **sum** jitna chhota ho sake utna hona chahiye.

**4.** `1e-9` se kam farq wale sums barabar hain. Tab wo list return karo jo dictionary order mein pehle aati hai: sabse chhota `pick[0]`, phir sabse chhota `pick[1]`, aur aage aise hi.

**Kya dikhta hai.** Doorian haath se jaanchi gayi hain aur sahi hain. Koi setting do baar use nahi hoti. Par jab koi wahi logs doosre kram mein deta hai, tool unhe doosre naam deta hai, aur pencil lekar baitha insaan aksar chhote sum wali matching dhoondh leta hai.

Program chalta hai. **Jo galat hai use dhoondho aur `match_runs` ko theek karo.** Uske input ko mat badalna. Baaki program sahi hai.
