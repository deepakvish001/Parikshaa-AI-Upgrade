Ek factory par ratchet tariff lagta hai. `a_i` din `i` ka sabse bada load hai. Agar bill din `l` se shuru ho, to `l` se aage har din `i` par **din `l` se din `i` tak dekha gaya sabse bada load** charge hota hai. Charge kabhi neeche nahi aata.

Factory ek contracted demand `f` bhi sign karti hai: kisi din `f` se kam charge nahi hota.

Isliye din `i` ka kharcha `max(f, a_l, a_{l+1}, …, a_i)` hai.

**Har sawaal `l, r, f` ke liye din `l` se `r` tak ka kul kharcha batao.**

Sawaal ek doosre se alag hain. Function `demandBills(a, ls, rs, fs)` likho (Python aur C me: `demand_bills`) jo har sawaal ka ek total lautaye.
