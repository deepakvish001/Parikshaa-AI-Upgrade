Tani hui dori ke `n` motiyon me se har ek kitna neeche jhukta hai, nikaalo.

Do fixed pins ke beech ke dhaage par `n` moti hain, 0 se numbered, ek naram gaddi ke upar.

- Isme `n + 1` tukde hain. Tukda $i$ moti $i-1$ aur moti $i$ ko jodta hai; pehla left pin se shuru hota hai aur aakhri right pin par khatam. Uski stiffness $p_i$ hai.
- Moti $i$ ke neeche ki gaddi $q_i$ stiffness se wapas dhakelti hai.
- Moti $i$ ka wazan $w_i$ hai; negative wazan use upar kheenchta hai.

$h_i$ moti $i$ ka neeche jaana hai, aur pins ke liye $h_{-1} = h_n = 0$. Har moti ke liye

$$p_i \cdot (h_i - h_{i-1}) + p_{i+1} \cdot (h_i - h_{i+1}) + q_i \cdot h_i = w_i$$

**`bead_sinks(pull, pad, weight)` likho.** `pull` `n + 1` numbers $p_i$ wala 1-D **integer** array hai; `pad` aur `weight` `n` numbers $q_i$ aur $w_i$ wale 1-D integer arrays hain.

**Lambai `n` ka 1-D float array `h` return karo.** Upar uthe moti ka number negative hai. Inputs ko mat badalna.

50000 moti ho sakte hain. Poori `n × n` float table ko 20 GB chahiye, aur judge 256 MB deta hai.

Aas paas ka program cases padhta hai aur results print karta hai.
