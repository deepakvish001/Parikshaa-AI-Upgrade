Ek space telescope ne ek star ke `n` exposures ek ke baad ek liye hain. Exposure `i` ne brightness `a[i]` naapi. Kuch exposures cosmic ray lagne se kharab hain, isliye team har stretch ko use karne se pehle saaf karti hai.

`c` numbers ki list ki **middle value** wo number hai jo list sort karne ke baad position `⌈c / 2⌉` par aata hai (ginti 1 se).

Request `l r k` aise saaf hoti hai, sirf exposures `l` se `r` tak lekar:

1. Unki brightness ki middle value ko `M` kaho.
2. Stretch ke har exposure ki doori `|a[i] - M|` likho. In dooriyon ki middle value ko `D` kaho.
3. Theek wahi exposures **rakho** jinke liye `|a[i] - M| ≤ k × D` hai.

**Har request ke liye batao ki kitne exposures rakhe gaye aur unki brightness ka sum kya hai.** Requests data ko badalti nahi.

Function `clippedTotals(n, a, requests)` likho (Python aur C me: `clipped_totals`) jo har request ke liye dono numbers lautaye.
