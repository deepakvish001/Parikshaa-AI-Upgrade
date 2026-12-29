Ek star ke `n` exposures ne brightness `a[i]` naapi. **Har request `l r k` ke liye batao ki `l` se `r` tak ke kitne exposures rakhe gaye aur unki brightness ka sum kya hai.**

`c` numbers ki list ki **middle value** wo number hai jo list sort karne ke baad position `⌈c / 2⌉` par aata hai (ginti 1 se).

Sirf exposures `l` se `r` tak lekar:

1. Unki brightness ki middle value ko `M` kaho.
2. Stretch ke har exposure ki doori `|a[i] - M|` likho. In dooriyon ki middle value ko `D` kaho.
3. Theek wahi exposures **rakho** jinke liye `|a[i] - M| ≤ k × D` hai.

Requests data ko badalti nahi.

Function `clippedTotals(n, a, requests)` likho (Python aur C me: `clipped_totals`) jo har request ke liye dono numbers lautaye.
