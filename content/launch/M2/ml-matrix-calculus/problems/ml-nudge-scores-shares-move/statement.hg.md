Ek canteen app `k` dishes mein se har ek ko ek score deta hai. Screen ka jitna hissa dish $i$ ko milta hai wo uska **share** hai:

$$p_i = \frac{\exp(z_i / \tau)}{\sum_j \exp(z_j / \tau)}$$

Yahan $z_i$ score hai aur $\tau$ (tau) 0 se bada number hai: chhota $\tau$ lagbhag sab kuch sabse achhi dish ko deta hai, bada $\tau$ screen ko barabar baant deta hai.

Kal saare scores ek pata disha mein thoda hilenge: score $i$ ki speed $v_i$ hai. Yaani bahut chhote time $\epsilon$ ke baad scores $z + \epsilon v$ honge. Shuru mein har share kitni tezi se hilta hai?

$$c_i = \frac{d}{d\epsilon}\, p_i(z + \epsilon v) \quad (\epsilon = 0 \text{ par})$$

**`shares_and_change(Z, V, tau)` likho.** `Z` aur `V` float arrays hain, shape `(n, k)`. Har row ek screen hai jiski apni `k` dishes hain; rows ka aapas mein koi rishta nahi. `tau` sab rows ke liye ek float hai. `(n, k)` shape ke do arrays return karo: shares, aur shares ki speeds $c$.

Ek screen par 20000 dishes ho sakti hain, isliye dish-ke-saamne-dish wali table memory mein nahi aayegi. Scores 1000 tak bade ho sakte hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
