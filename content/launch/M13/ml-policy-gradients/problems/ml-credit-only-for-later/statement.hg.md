Hamare board game Turtle Race mein ek computer player poore games se seekhta hai. `b` games tables mein rakhe hain, har game ki ek row aur `T` columns, har move ka ek. Game $i$ mein sirf `lengths[i]` moves hain. Uski aakhri move ke baad ke cells kisi move ke nahi hain: unmein wahi pada hai jo recorder mein tha, koi bhi number.

Ek move ko apne points ka aur **usi game mein baad mein** aaye points ka credit milta hai, pehle wale ka kabhi nahi. Ek move baad aane wala coin `gamma` guna gina jaata hai. Game $i$ mein $L_i$ moves hain, ginti 0 se:

$$G_{i,t} = \sum_{u=t}^{L_i - 1} \gamma^{u-t} \cdot r_{i,u}$$

Loss **saare games ki saari asli moves** ka ek saath mean hai, jahan $\ell_{i,t}$ us chance ka log hai jo player ne apni chali hui move ko diya tha:

$$\text{loss} = -\frac{1}{\sum_i L_i} \sum_i \sum_{t=0}^{L_i - 1} G_{i,t} \cdot \ell_{i,t}$$

**Logon ne kya dekha.** Diya ne ek game khela aur use akela save kiya; uske credits kaagaz ke hisaab se mil gaye. Phir wahi game ek lambe game ke saath batch mein save hua. Ab uske credits alag the, jabki uski ek bhi move nahi badli thi. Barabar lambai wale games ke batch mein sab phir se theek tha.

**Bug dhoondo aur `race_loss(rewards, logp, lengths, gamma)` ko theek karo.** Loss aur ek 1-D array return karo jisme har game ki pehli move ka credit $G_{i,0}$ ho. Inputs ko mat badalna. Starter mein kharab program hai: wo chalta hai, par plan par nahi chalta.
