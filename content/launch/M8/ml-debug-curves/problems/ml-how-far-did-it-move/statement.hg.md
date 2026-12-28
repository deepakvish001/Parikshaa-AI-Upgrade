Ek lab aisa model train karti hai jo gaanon par "wedding" ya "monsoon" jaise tags lagata hai. Learning rate har layer ke liye theek hai ya nahi, ye dekhne ke liye ek tool naapta hai ki har step layer ko kitna hilata hai, layer ke apne size ke mukable. Use ek junior engineer ne likha hai, aur tum uska review kar rahe ho.

Ek layer mein `s` weights hain. `start` mein wo pehle step se pehle ke hain, aur `steps` ki row $i$ mein wo hai jo step $i$ unme **jodta** hai. Yaani step $i$ se pehle weights hain

$$w_i = \text{start} + \text{steps}_1 + \dots + \text{steps}_{i-1}$$

`move_report(start, steps, low, high)` ko ye **karna chahiye**. Numbers ki list $v$ ka size $\|v\| = \sqrt{\sum_j v_j^2}$ hai. Har step ka move hai

$$q_i = \log_{10} \frac{\|\text{steps}_i\|}{\|w_i\|}$$

- Jo step sirf zeros jodta hai, ya aise weights se shuru hota hai jo saare 0 hain, uska koi move nahi: use har jagah chhod do.
- Bache hue steps par $q_i$ ka mean return karo, aur ye bhi ki unmein se kitne band ke bahar hain, yaani $q_i < \text{low}$ ya $q_i > \text{high}$. Koi step na bache to 0 aur 0 return karo.

Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Jis layer ke saare weights lagbhag ek size ke hain, aur steps bhi, uski report sahi hai. Par jis layer mein ek-do weights 0 ke paas se guzarte hain, use tool bahut zyada hilta hua batata hai, lagbhag har step band ke upar. Team is wajah se teen baar learning rate ghata chuki hai, jabki plots dikhate hain ki ye layer mushkil se hilti hai.

Program chalta hai. **Galti dhoondo aur `move_report` ko theek karo.**
