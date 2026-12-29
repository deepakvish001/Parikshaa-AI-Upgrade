Har trip ke liye wo sabse kam charge nikaalo jo `u` par hona chahiye taaki trolley `v` tak pahunche.

`n` poles ek tree hain, pole `1` substation par, aur har doosre pole `i` ki ek line pole `parent[i]` tak.

Pole `i` ke upar wali line par kisi bhi direction me chalne se battery `change[i]` units badalti hai: `change[i] > 0` to charge, `change[i] < 0` to kharch. Battery ki koi upper limit nahi, par ride ke dauraan **wo kabhi 0 se neeche nahi** ja sakti.

Trip `u` se `v` tak ekmatr raaste se hoti hai. **Wo sabse kam charge lautao.**

Function `startCharge(n, parent, change, trips)` likho (Python aur C me: `start_charge`) jo har trip ka ek number lautaye.
