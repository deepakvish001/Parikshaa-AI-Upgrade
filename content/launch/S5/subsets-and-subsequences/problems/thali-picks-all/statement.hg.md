`n` dishes `0` se `n − 1` numbered hain, dish `i` ki ek keemat hai. **Thali** dishes ka koi bhi chunaav hai, ek bhi nahi se sab tak: `2^n` thalis.

**Order:** pehle dish `0` tay karo, phir `1`, aur aage; har dish par use **skip** karne wali saari thalis use **take** karne wali sabse pehle. Dal (`0`), rice (`1`) aur sabzi (`2`) ke liye:

1. khaali thali
2. sabzi
3. rice
4. rice, sabzi
5. dal
6. dal, sabzi
7. dal, rice
8. dal, rice, sabzi

**Is order me har thali ek line me print karo: dishes ki ginti, phir unke daam index order me. Phir kitni thalis `B` tak ki hain print karo.** Khaali thali ki line `0` hai aur daam `0`. Same daam wali dishes bhi alag hain.

Recursive function `listThalis(prices, i, cur, total, budget, lines)` likho (Python aur C me: `list_thalis`). Dishes `0` se `i − 1` tay hain. Pehle dish `i` ke bina call karo, phir use `cur` me daal kar call karo aur hata do. `i = n` par `lines` me ek line jodo. Uski kitni thalis budget me aati hain, wo return karo.
