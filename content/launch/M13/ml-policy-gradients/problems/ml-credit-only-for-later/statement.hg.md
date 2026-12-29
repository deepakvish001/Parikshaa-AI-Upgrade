`race_loss(rewards, logp, lengths, gamma)` theek karo, jo games ke batch par policy-gradient loss nikaalta hai. Ye toota hua hai: akela save kiya game sahi credits paata hai, par lambe game ke saath batch mein uske credits badal jaate hain, jabki koi move nahi badla. Barabar lambai par sab theek hai.

`rewards` aur `logp` `(b, T)` hain: har game ki ek row, har move ka ek column. Game $i$ mein sirf `lengths[i]` moves hain; uske baad ke cells mein koi bhi number ho sakta hai.

Move ko apne points aur **usi game mein baad** mein aaye points ka credit milta hai, pehle walon ka kabhi nahi. Ek move baad ka coin `gamma` guna gina jaata hai. $L_i$ moves ke saath, 0 se gin kar:

$$G_{i,t} = \sum_{u=t}^{L_i - 1} \gamma^{u-t} \cdot r_{i,u}$$

Loss **saare games ke saare asli moves** par ek saath mean hai, jahan $\ell_{i,t}$ chale gaye move ka log chance hai:

$$\text{loss} = -\frac{1}{\sum_i L_i} \sum_i \sum_{t=0}^{L_i - 1} G_{i,t} \cdot \ell_{i,t}$$

**Loss aur har game ke pehle move ke credit $G_{i,0}$ ki 1-D array return karo.** Inputs ko mat badalna.
