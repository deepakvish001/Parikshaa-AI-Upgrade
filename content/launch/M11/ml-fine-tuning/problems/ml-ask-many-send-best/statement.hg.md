Help desk ka model ek sawaal par `m` alag jawab de sakta hai. Ek reward model har jawab ko ek tay score deta hai. Bina training ke behtar jawab bhejne ke liye desk model se `n` baar poochti hai aur sabse zyada reward wala jawab bhejti hai. Agar aaye hue kai jawab ka reward sabse zyada aur barabar ho, to jo **pehle aaya** wahi bheja jaata hai.

Har baar jawab $i$ ka chance wahi rehta hai, pehle kuch bhi aaya ho:

$$p_i = \frac{w_i}{\sum_j w_j}$$

Yahan $w_i$ yaani `weights[i]`, ek whole number jo 0 bhi ho sakta hai. Alag jawabon ke reward barabar ho sakte hain.

Maan lo $q_i$ wo chance hai ki jawab $i$ hi bheja jaaye. **`best_of(rewards, weights, n, mark)` likho** aur chaar cheezein isi order mein return karo:

1. saare chances $q_i$, `m` numbers ka array;
2. bheje gaye jawab ka mean reward, $\sum_i q_i \cdot \text{rewards}_i$;
3. bheje gaye jawab model ki apni aadat se kitna door gaye, natural log ke saath:

$$\text{KL} = \sum_{i:\ q_i > 0} q_i \log \frac{q_i}{p_i}$$

4. sabse kam kitni baar poochne par (1 ya zyada) mean reward **kam se kam** `mark` hota hai, ya `0` agar kitni bhi baar poochne se wahan nahi pahunchte. Ye `n` par depend nahi karta.

Ye sab exact values hain: pehle kaagaz par nikaalo, random draws ki zaroorat nahi. Inputs ko mat badalna.
