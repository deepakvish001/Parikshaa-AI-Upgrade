Har gaon ke liye red card ke baad aur white card ke baad beemari ka chance nikaalo.

Card red (**positive**) hota hai ya white rehta hai. Har gaon ke liye:

- `ill`: bukhaar wale logon ka share;
- `hit`: beemar ke liye red ka chance;
- `alarm`: **swasth** ke liye red ka chance.

Ek random insaan card ek baar use karta hai. Nikaalo:

1. $P(\text{ill} \mid \text{red})$
2. $P(\text{ill} \mid \text{white})$

**`after_card(ill, hit, alarm)` likho.** Teeno lambai `n` ke 1-D float arrays hain, har gaon ki ek entry.

**Lambai `n` ke do 1-D float arrays return karo:** har gaon ka pehla chance, phir doosra.

Jo colour aa hi nahi sakta (uska total chance theek 0, jaise koi beemar nahi aur `alarm` 0 to red nahi) uspar chance ka matlab nahi: wahan `-1.0` rakho.

Aas paas ka program cases padhta hai aur results print karta hai.
