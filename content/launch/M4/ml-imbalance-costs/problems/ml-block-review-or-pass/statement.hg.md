Har review team size ke liye har payment ka teen mein se ek action chuno taaki total expected loss (rupees mein) sabse kam ho.

Payment $i$ ka amount $a_i$ rupees hai aur fraud chance $r_i$ **percent** mein. Expected losses:

- **pass:** fraud poora amount le jaata hai: $\frac{r_i}{100} \cdot a_i$
- **block:** imaandaar customer naraaz hota hai aur `anger` rupees ka nuksaan: $\left(1 - \frac{r_i}{100}\right) \cdot \text{anger}$
- **review:** ek insaan `fee` rupees mein dekhta hai aur `share` percent fraud pakadta hai; baaki nikal jaate hain: $\text{fee} + \frac{r_i}{100} \cdot \left(1 - \frac{\text{share}}{100}\right) \cdot a_i$

Size $b$ ki team **zyada se zyada** $b$ payments review kar sakti hai. Ties:

- pass aur block ka kharcha barabar ho to pass;
- review tabhi jab wo dono se **strictly** sasta ho;
- do payments review se barabar bachayein aur ek hi ko mil sake, to chhote index wali ko.

Saare inputs poore numbers hain, isliye har loss 1/10000 rupee ka poora number hai aur barabar matlab sach mein barabar.

**`plan_for_teams(amount, risk, anger, fee, share, teams)` likho.** `amount` aur `risk` ki lambai `n` hai, `teams` ki `q`; baaki teen akele numbers hain. `q` lambai ke **chaar arrays return karo**, har team size ki ek entry: total expected loss rupees mein, aur kitni payments pass, block aur review hui. Inputs mat badalna. Ek case mein 50,000 payments aur 20,000 team sizes ho sakte hain.
