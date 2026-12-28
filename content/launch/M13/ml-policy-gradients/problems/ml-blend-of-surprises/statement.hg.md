`N` delivery robots ek saath colony mein chalte hain, aur sab ek hi table mein likhte hain jisme `T` rows hain, har step ki ek. Row $t$ mein robot $i$ ne `rewards[t, i]` kamaya, aur `values[t, i]` wo hai jo critic ko us jagah se ummeed thi, $V_{t,i}$. Jis robot ki trip row $t$ mein khatam hoti hai, wo usi column ki row $t+1$ mein **nayi trip** shuru karta hai.

Trip do tarah se khatam ho sakti hai, aur dono ek jaise nahi hain:

- **Delivered** (`done[t, i] = 1`): iske baad kuch aur nahi kamaya ja sakta. Aage ki keemat 0 hai.
- **Shift ki ghanti** (`cut[t, i] = 1`): robot ko bas beech raaste se wapas bula liya jaata hai. Raaste mein aur bhi milna tha: ghanti bajte waqt wo jahan khada tha, us jagah ki critic wali value `boot[t, i]` hai.
- Agar ek hi cell mein dono 1 hain, to parcel deliver hua: `boot` nahi dekha jaata.

$N_{t,i}$ aage ki keemat hai: delivery ke baad 0, ghanti ke baad `boot[t, i]`, warna usi column ki agli row ki value. Aakhri row ke baad `tail[i]` aata hai, yaani us jagah ki value jahan robot $i$ ab khada hai. Ek step ka **surprise** ye hai:

$$\delta_{t,i} = r_{t,i} + \gamma \cdot N_{t,i} - V_{t,i}$$

Ek step ki **shabaashi** us step se lekar table mein usi trip ki aakhri row $e$ tak ke surprises ko milati hai:

$$A_{t,i} = \sum_{u=t}^{e} (\gamma \lambda)^{u-t} \cdot \delta_{u,i}$$

**`blend(rewards, values, tail, done, cut, boot, gamma, lam)` likho.** Shabaashi ka `(T, N)` array return karo, aur `N` lambai ka ek array jisme har robot ke critic targets $A_{t,i} + V_{t,i}$ ka rows par mean ho. Inputs ko mat badalna.
