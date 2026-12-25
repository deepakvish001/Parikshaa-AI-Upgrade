Ek nayi metro line me `n` stations hain. Har station ko ek tarah ka entry gate milta hai: **card gate** `card[i]` rupaye me ya **QR gate** `qr[i]` rupaye me.

`m` companies apne staff ko metro se bhejti hain. Company `j` ke paas un stations ki list hai jo uska staff use karta hai. Gates tay hone ke baad company teen passes me se ek chunti hai, jo uske liye sabse sasta ho:

- **card pass**: card gates par free, par list ke har us station ke liye `p` rupaye jahan QR gate hai;
- **QR pass**: QR gates par free, par list ke har us station ke liye `q` rupaye jahan card gate hai;
- **double pass**: har jagah chalta hai aur kul `r` rupaye ka hai.

`p`, `q` aur `r` har company ke liye alag hote hain. Metro ne waada kiya hai ki companies passes par jo bhi kharch karengi, wo use wapas degi.

**Gates aise chuno ki saare gates ka daam aur saare refunds ka jod sabse kam ho, aur wo jod print karo.**

Function `cheapestGates(n, card, qr, companies)` likho (Python aur C me: `cheapest_gates`) jo sabse chhota jod lautaye.
