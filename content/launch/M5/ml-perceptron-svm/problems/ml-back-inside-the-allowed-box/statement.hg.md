Ek gaon mein saajha anaaj ka din hota hai. Har parivaar ya to **dene wala** hai ($y_i = 1$) ya **lene wala** ($y_i = -1$). Parivaar $i$ ki ichchha $v_i$ quintal ki hai. Ichchha uski limit $C_i$ se zyada bhi ho sakti hai, ya 0 se kam bhi. Asli maatra $a_i$ daftar tay karta hai. Teen niyam maanne hain:

- har maatra apne parivaar mein baithe: $0 \le a_i \le C_i$
- jitna diya jaaye utna hi liya jaaye: $\sum_{i=1}^{n} y_i\,a_i = 0$
- saara anaaj ek hi taraazu par tulta hai, aur taraazu diya aur liya milakar sirf $B$ quintal sambhal sakta hai: $\sum_{i=1}^{n} a_i \le B$

Parivaar ko badlaav apne weight $c_i > 0$ ke hisaab se bura lagta hai. Daftar sabse kam kul naraazgi chahta hai

$$\frac{1}{2}\sum_{i=1}^{n} c_i\,(a_i - v_i)^2$$

**`settle(v, c, C, y, B)` likho.** Pehle chaar 1-D arrays hain, length `n`, aur `B` ek number hai. Sabse achhi maatraon ki array return karo. Sabse achha jawab hamesha theek ek hota hai. Inputs ko mat badalna.

Yahi step training ke waqt classifier ke multipliers ko niyam mein rakhta hai: unhe ek box mein rehna hota hai, aur unka sign wala sum 0 rehna chahiye.

`n` 40000 ho sakta hai, isliye jo tareeka har possible jawab ke liye saare parivaar dobara dekhe, wo bahut dheema hai. Jo tareeka step by step sirf jawab ke paas pahunchta hai, use har parivaar ke liye `0.000001` ke andar aana hoga.
