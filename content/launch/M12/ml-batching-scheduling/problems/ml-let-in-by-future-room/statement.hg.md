Model server me requests tabhi admit karo jab chal rahi sabki, saare aane wale steps par, **peak** memory `limit` tokens ke andar rahe.

**Running** request i ke paas abhi `held[i]` tokens hain aur wo `left[i]` aur likhegi. **Waiting** request j apne prompt, `prompt[j]` tokens, ke saath aayegi aur phir `need[j]` tokens likhegi. Time steps 1, 2, 3, … me chalta hai:

- har step me andar ki har request ek token likhti hai, to ek token zyada rakhti hai;
- step s me aakhri token likhne wali request step s ke **dauraan** sab kuch rakhti hai, aur step s + 1 se kuch nahi.

To abhi `h` tokens aur `r` likhne wali request step $s \le r$ me $h + s$ tokens rakhti hai, baad me 0. **Peak** andar ki saari requests ka saare steps par sabse bada sum hai:

$$\text{peak} = \max_{s \ge 1} \sum_{i:\ r_i \ge s} (h_i + s)$$

Requests **abhi**, step 1 se pehle, queue ke order me andar aati hain. Agli tab aati hai jab use aur andar walon ko milakar peak **zyada se zyada** `limit` ho. Pehli na fit hone wali par darwaza band: uske peeche koi nahi aata, chahe fit ho jaata.

**`let_in(held, left, prompt, need, limit)` likho.** Pehle chaar 1-D whole-number arrays hain (`held` aur `left` khaali ho sakte hain). **Teen whole numbers return karo:** kitne andar aaye, baad ka peak, aur wo **sabse pehla** step jab wo peak aata hai. Sirf running requests hi limit paar karein to koi nahi aata. Ant me koi andar na ho to peak aur step 0. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
