`n` gaon ek line me hain, number `1` se `n`. Ek diesel tanker gaon `1` se chalta hai aur use gaon `n` tak pahunchna hai.

Gaon `j` ka tractor use **aage** kisi bhi gaon `i` tak kheench sakta hai jahan `j < i ≤ j + w`, aur wahan `load[i]` drum utaare jaate hain. Us hop ka kharch `fee[j] + rate[j] * load[i]` rupaye hai:

`fee[j] + rate[j] * load[i]`

Phir gaon `i` ka tractor lete ho, aur aage aise hi. Jin gaon ko chhod dete ho unhe kuch nahi milta aur unka kuch kharch nahi.

**Tanker ko gaon `1` se gaon `n` tak le jaane ka sabse kam kul kharch batao.**

Function `cheapestTow(n, w, fee, rate, load)` likho (Python aur C me: `cheapest_tow`) jo ye kharch lautaye.
