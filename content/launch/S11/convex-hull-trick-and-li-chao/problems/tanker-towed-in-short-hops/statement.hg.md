Main nahar ke saath `n` gaon ek line me hain, number `1` se `n`. Ek diesel tanker gaon `1` se chalta hai aur use gaon `n` tak pahunchna hai.

Use aage badhane ke liye us gaon ka tractor kiraye par lete ho jahan tanker khada hai. Gaon `j` ka tractor use **aage** kisi bhi gaon `i` tak kheench sakta hai jahan `j < i ≤ j + w`. Wahan wo tanker chhod deta hai aur diesel ke `load[i]` drum utaare jaate hain. Us ek hop ka kharch

`fee[j] + rate[j] * load[i]`

rupaye hai: kiraya, aur us stop par utarne wale har drum ka tractor ka rate. Jin gaon ko chhod kar nikal jaate ho unhe kuch nahi milta aur unka kuch kharch nahi. Phir gaon `i` ka tractor lete ho, aur aage aise hi.

**Tanker ko gaon `1` se gaon `n` tak le jaane ka sabse kam kul kharch batao.**

Function `cheapestTow(n, w, fee, rate, load)` likho (Python aur C me: `cheapest_tow`) jo ye kharch lautaye.
