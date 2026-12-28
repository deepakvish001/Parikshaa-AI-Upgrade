Ek language model har request ke har token ke liye memory mein notes rakhta hai. Memory mein `limit` tokens aate hain. Ye sab CPU par simulate kiya gaya hai.

Ek **chal rahi** request i ke paas abhi `held[i]` tokens hain aur wo `left[i]` aur likhegi. Ek **wait kar rahi** request j apne prompt, yaani `prompt[j]` tokens, ke saath andar aayegi aur phir `need[j]` tokens likhegi. Ab se time steps 1, 2, 3, … mein chalta hai:

- har step mein andar ki har request ek token likhti hai, isliye uske paas ek token badh jaata hai;
- jo request apna aakhri token step s mein likhti hai, wo step s ke **dauraan** sab kuch rakhti hai, aur step s + 1 se kuch nahi.

Yaani jis request ke paas abhi `h` tokens hain aur `r` likhne baaki hain, wo step $s \le r$ mein $h + s$ tokens rakhti hai, aur baad mein 0. **Peak** andar ki sab requests ke sum ki sabse badi value hai, sab steps mein:

$$\text{peak} = \max_{s \ge 1} \sum_{i:\ r_i \ge s} (h_i + s)$$

Requests ko **abhi**, step 1 se pehle, queue ke order mein andar liya jaata hai. Agli request tab aati hai jab use aur andar ki sab requests ko mila kar peak `limit` se **zyada na ho**. Jo pehli request fit nahi hoti, wahin darwaza band: uske peeche koi nahi aata, chahe wo fit ho jaata.

**`let_in(held, left, prompt, need, limit)` likho.** Pehle chaar 1-D whole-number arrays hain (`held` aur `left` khaali ho sakte hain). Teen whole numbers return karo: kitni requests andar aayi, uske baad ka peak, aur wo **sabse pehla** step jisme ye peak aata hai. Agar chal rahi requests akele hi limit paar karti hain, to koi andar nahi aata. Agar ant mein andar koi nahi hai, to peak aur step 0 hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
