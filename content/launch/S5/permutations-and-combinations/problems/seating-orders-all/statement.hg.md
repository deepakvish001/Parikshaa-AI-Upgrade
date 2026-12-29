`n` guests ko `0` se `n − 1` numbered `n` chairs par baithana hai. List ki position `0` wala guest `0` hai, agla guest `1`, aur aage isi tarah. Kisi do ka naam same nahi. **Har seating order ek line me print karo, naam ek space se alag, phir orders ki ginti.**

**Order:** pehle chair `0` bharo, phir chair `1`, aur aage; har chair par free guests ko list order me try karo. Yaani pehla order list khud hai aur aakhri list ulti. anu, ravi, om ke liye:

1. anu ravi om
2. anu om ravi
3. ravi anu om
4. ravi om anu
5. om anu ravi
6. om ravi anu

Ye alphabetical order **nahi** hai.

Ise recursive function `seatAll(names, used, cur, lines)` ki tarah likho (Python aur C me: `seat_all`; exact parameters starter me hain). `cur` me baith chuke guests hain, aur unke liye `used[g]` true hai. Agli chair par har free guest `g` try karo: `g` mark karo, `cur` me daalo, khud ko call karo, phir dono wapas lo. Saari chairs bhar jaayein to `cur` ko `lines` me ek line banao. Kitne orders likhe, wo return karo.
