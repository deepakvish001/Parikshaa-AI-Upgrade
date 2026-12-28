Sports day par kuch bachche ek bahut mushkil daud ki koshish karte hain. Bachcha $i$ chance $p_i$ se pura karta hai, aur koi bachcha doosre ka chance nahi badalta. Hamein chance chahiye ki **kam se kam ek** bachcha pura kare. Ye 1 minus wo chance hai jisme sab fail hote hain:

$$P = 1 - (1 - p_1) \cdot (1 - p_2) \cdots (1 - p_n)$$

Kuch chances float ke liye bahut chhote hain, aur kuch 1 ke itne paas ki float unhe 1 par round kar deta hai. Isliye program sirf natural logs $l_i = \log p_i$ rakhta hai, aur use jawab bhi log mein chahiye.

- `0`, 1 ka log hai: ye bachcha pakka pura karega.
- `-inf`, 0 ka log hai: ye bachcha pakka fail hoga.
- Baaki har log `-10000` aur `-1e-300` ke beech hai. Jaise `-10000` aise chance ka log hai jisme point ke baad 4000 se zyada zeros hain, aur `-1e-300` 1 se zara sa kam chance ka.

**`log_any_finishes(logs)` likho.** `logs` 1-D float array hai jisme $n$ values $l_i$ hain. $\log P$ return karo, jo 0 ya usse kam hota hai, ya `-inf` jab koi pura kar hi nahi sakta. **Har** allowed input ke liye kam se kam pehle 9 digits sahi hone chahiye. Jo jawab 0 se `1e-290` se bhi kam door ho, wo 0 maana jaata hai. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
