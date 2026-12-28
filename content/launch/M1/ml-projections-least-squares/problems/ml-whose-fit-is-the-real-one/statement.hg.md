Ek photo shop print ke naap se, jaise size aur darkness, andaaza lagati hai ki kitni ink lagegi. Table `A` ki row $i$ mein ek purane print ke naap hain, aur `y[i]` wo ink hai jo sach mein lagi. `n` weights ki list $c$, har column ka ek, $\sum_j A_{ij} c_j$ andaaza deti hai. Weights ka **miss** hai

$$S(c) = \sum_i \left( y_i - \sum_j A_{ij} c_j \right)^2$$

Kai helpers mein se har ek kehta hai ki uske weights sabse achhe hain. Har claim ke liye malik do baatein poochta hai.

- Kya claim **right** hai: kya weights ki **koi** bhi list isse chhota miss nahi deti?
- Galat ho to: sirf **ek** weight ko kisi bhi value par badlein aur baaki waise hi rahein, to miss kitna ghat sakta hai? Wo weight lo jisse sabse zyada fayda ho. Is ghatav ko **saving** kaho.

Kai alag claims ek saath right ho sakte hain. Ye bhi ho sakta hai ki ek bhi na ho.

**`check_claims(A, y, claims)` likho.** `A` ek `(m, n)` float array hai, `y` mein `m` numbers hain, `claims` ek `(k, n)` array hai jisme har row ek claim hai. `right` return karo, `k` True ya False ka array, aur `saving`, `k` numbers ka array jisme har right claim ke liye 0 ho.

Claims rounded numbers hain. Isliye claim tab right hai jab uska miss sabse chhote possible miss se $10^{-9} \cdot \sum_i y_i^2$ se kam upar ho. Koi test is limit ke paas nahi aata: right claims kam se kam 100 guna zyada paas hain, aur galat claims ki to saving hi 100 guna se zyada badi hai.
