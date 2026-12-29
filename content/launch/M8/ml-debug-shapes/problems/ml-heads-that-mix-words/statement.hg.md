Us code mein **bug dhoondho** jo har attention head ki ek similarity table banata hai.

Batch mein `m` texts hain, har ek mein `n` words, har word `d` numbers ki ek row. `heads` heads hain. Har head ke paas **har word** ke barabar ginti ke padosi numbers hain: $r = d / \text{heads}$ ho to head $h$ ke numbers $hr$ se $hr + r - 1$ hain. Heads, words aur numbers 0 se gine jaate hain.

Har text aur head ke liye `head_tables` ko ek table banani chahiye ki us head ke liye do words kitne milte hain. $x_{s,j}$ word $s$ ka number $j$ ho to:

$$T_{s,u} = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} x_{s,\,hr+j} \cdot x_{u,\,hr+j}$$

Tester ne 4 words aur 2 heads wala text liya aur **sirf word 1** badla. Head 0 mein words 2 aur 3 wala cell hil gaya, jabki dono ko chhua nahi tha. Head 1 mein kuch nahi hila. Ek word ya ek head ke saath koi test kabhi fail nahi hua.

**Dhoondho kya galat hai aur `head_tables(x, heads)` theek karo.** `x` ka shape `(m, n, d)` hai, aur `heads`, `d` ko divide karta hai. `(m, heads, n, n)` shape ki tables return karo. Inputs ko mat badalna. Function ke aas paas ka reading aur printing sahi hai.
