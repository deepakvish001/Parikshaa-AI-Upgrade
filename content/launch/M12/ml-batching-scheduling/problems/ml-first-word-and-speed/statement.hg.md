Token log se serving metrics nikaalo: har request ka pehle token tak ka time aur mean gap, aur server ka throughput.

Log batata hai ki har token **kis request** ko aur **kab** (milliseconds) mila. Kai workers usme likhte hain, isliye lines **time ke order me nahi**.

- request ka **first wait**: uske sabse pehle token ka time minus uska arrival;
- request ka **mean gap**: time order me uske ek token aur agle ke beech ka mean time;
- poore server ki **speed**, tokens per **second** me:

$$\text{speed} = 1000 \cdot \frac{\text{tokens in the log}}{\text{latest token time} - \text{earliest arrival}}$$

**`read_log(arrival, who, when)` likho.** `arrival` me requests 0, 1, …, n−1 ka arrival time hai, kisi bhi time order me. `who[j]` aur `when[j]` log ki line j ka request number aur time hain. **`(wait, gap, speed)` return karo:** n length ke do arrays aur ek number.

Theek ek token wali request ka gap `0` hai. Jis request ko abhi koi token nahi, uska wait `-1` aur gap `0`; uska arrival phir bhi earliest arrival me ginta hai. Ek request ke do tokens ka time same ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
