Board ki power lines par ek test trolley chalti hai. `n` poles ek tree banate hain jisme pole `1` substation par hai, aur baaki har pole `i` se pole `parent[i]` tak ek line hai.

Pole `i` ke upar wali poori line par chalne se, kisi bhi direction me, trolley ki battery `change[i]` units badalti hai. Live line use charge karti hai (`change[i] > 0`) aur dead line drain karti hai (`change[i] < 0`). Battery ki koi upper limit nahi, par ride ke dauraan **wo kabhi 0 se neeche nahi ja sakti**.

Pole `u` se pole `v` tak ekmatr route wale har trip ke liye **wo sabse chhota charge batao jo trolley ke paas `u` par hona chahiye** taaki trip poori ho.

Function `startCharge(n, parent, change, trips)` likho (Python aur C me: `start_charge`) jo har trip ke liye ek number lautaye.
