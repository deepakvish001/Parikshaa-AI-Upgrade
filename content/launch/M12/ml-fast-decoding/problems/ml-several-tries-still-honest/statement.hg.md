Bada model agla token apne chances $p$ se chunna chahta hai. Ek sasta draft model, jiske chances $q$ hain, andaze lagata hai, aur ho sake to hum ek rakh lete hain. **Ek** andaza aksar fail hota hai, isliye $q$ se `m` tak andaze lete hain, har ek baaki se independent, aur unhe baari baari aazmate hain.

**Imaandaar tareeka.** Target $T = p$ se shuru karo. Har andaze $x$ ke liye:

- use chance $\min(1, T_x / q_x)$ se rakho; rakh liya to wahi jawab hai aur hum ruk jaate hain;
- refuse hua to target wo ban jaata hai jo abhi baaki hai. Har token $y$ ke liye $r_y = \max(0, T_y - q_y)$ lekar naya target hai

$$T_y = \frac{r_y}{\sum_z r_z}$$

Agar saare `m` andaze refuse hue, to jawab aakhri target se chuna jaata hai. Is tarah jawab ke chances theek $p$ hote hain, $q$ chahe jo ho.

**Jaldbaaz tareeka.** Kai programs target badalna bhool jaate hain: har andaza seedhe $p$ se parkha jaata hai, chance $\min(1, p_x / q_x)$ se, aur sab refuse hue to jawab $p$ se chuna jaata hai. Uske jawab ke chances alag hote hain, $b$.

**`many_tries(p_count, q_count, m)` likho.** Dono arrays mein 0 se shuru `V` whole numbers hain; har array ko uske apne jod se bhaag dekar $p$ aur $q$ milte hain. Simulation se nahi, exact chances ke roop mein ye return karo:

1. iska chance ki imaandaar tareeka apne `m` andazon mein se koi ek rakhta hai;
2. `V` length ka array: har token ke liye iska chance ki imaandaar tareeka **use andaze ke roop mein rakhta hai** (ant ka draw nahi gina jaata);
3. jaldbaaz tareeka kitna galat hai: $\frac{1}{2} \sum_y |b_y - p_y|$.

Agar kisi andaze ke baad kuch baaki nahi (saare $r_y = 0$), to wo andaza pakka rakha gaya tha, aur aage kisi ki zaroorat nahi. `V` aur `m` dono bade ho sakte hain: har andaze ke liye saare tokens par dobara jaana bahut dheema hai. Inputs ko mat badalna.
