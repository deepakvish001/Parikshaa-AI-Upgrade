Ek tailor do pins ke beech dhaage ko taan kar baandhta hai, ek naram cushion ke theek upar, aur us par `n` moti silta hai, 0 se gine hue. Har moti apne weight se thoda neeche dabta hai. Pins nahi hilti.

- Dhaage ke `n + 1` tukde hain. Tukda $i$ moti $i-1$ aur moti $i$ ko jodta hai; pehla tukda left pin se shuru hota hai aur aakhri right pin par khatam. Uski stiffness $p_i$ hai.
- Moti $i$ ke neeche cushion $q_i$ stiffness se wapas dhakelta hai.
- Moti $i$ ka weight $w_i$ hai. Negative weight ek chhota hook hai jo moti ko upar kheenchta hai.

Maano $h_i$ batata hai ki moti $i$ kitna neeche gaya, aur pins ke liye $h_{-1} = h_n = 0$ hai. Jab sab ruk jaaye, to har moti ke liye

$$p_i \cdot (h_i - h_{i-1}) + p_{i+1} \cdot (h_i - h_{i+1}) + q_i \cdot h_i = w_i$$

**`bead_sinks(pull, pad, weight)` likho.** `pull` 1-D **integer** array hai jisme `n + 1` numbers $p_i$ hain; `pad` aur `weight` 1-D integer arrays hain jinme `n` numbers $q_i$ aur $w_i$ hain. `n` length ka 1-D float array `h` return karo. Moti upar bhi ja sakta hai: tab uska number negative hai. Inputs ko mat badalna.

Moti 50000 tak ho sakte hain. Tab floats ki poori `n × n` table ko 20 GB chahiye, aur judge 256 MB deta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
