Bhopal ki ek train ticket site ko har payment par turant faisla lena hai. Payment $i$ ke liye use amount $a_i$ rupaye mein aur fraud ka chance $r_i$ **percent** mein pata hai. Teen actions hain, aur har ek ka rupaye mein **expected loss** hai:

- **pass:** fraud poora amount le jaata hai: $\frac{r_i}{100} \cdot a_i$
- **block:** sahi customer naaraz hota hai aur `anger` rupaye ka nuksaan hota hai: $\left(1 - \frac{r_i}{100}\right) \cdot \text{anger}$
- **review:** ek insaan `fee` rupaye mein use dekhta hai aur `share` percent fraud pakadta hai; baaki nikal jaate hain: $\text{fee} + \frac{r_i}{100} \cdot \left(1 - \frac{\text{share}}{100}\right) \cdot a_i$

Size $b$ ki team **zyada se zyada** $b$ payments review kar sakti hai. List ke har team size ke liye wo actions chuno jinka kul expected loss sabse kam ho. Ties aise suljhte hain:

- pass aur block ka loss barabar ho to pass;
- review sirf tab jab wo baaki dono actions se **sach mein** sasta ho, barabar nahi;
- agar review se do payments ki bachat barabar ho aur review ek ko hi mil sakta ho, to chhote index wale ko milta hai.

Saare inputs whole numbers hain, isliye har loss 1/10000 rupaye ka poora guna hai aur barabar ka matlab sach mein barabar hai.

**`plan_for_teams(amount, risk, anger, fee, share, teams)` likho.** `amount` aur `risk` ki length `n` hai, `teams` ki length `q`; baaki teen akele numbers hain. `q` length ke chaar arrays return karo, har team size ke liye ek entry: rupaye mein kul expected loss, aur kitne payments pass, block aur review hue. Inputs ko mat badalna. Ek case mein 50,000 payments aur 20,000 team sizes ho sakte hain.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
