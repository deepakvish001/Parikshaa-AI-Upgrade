**Aisi line dhoondho jisme theek `d` drops aur theek `k` crossed pairs hon, ya batao ki aisi koi line nahi hai.** Agar kai lines hon, to koi bhi ek print karo.

- `n` players ek line me khade hain. Unke ranks `1` se `n` tak ke numbers hain, sab alag. Line left se right padhi jaati hai.
- **Drop** wo jagah hai jahan do padosi khade hain aur left wale ka rank bada hai.
- **Crossed pair** koi bhi do players hain, padosi ho ya na ho, jinme zyada left wale ka rank bada hai.
- Line `3 1 2` me 1 drop hai (`3 1`) aur 2 crossed pairs hain (`3 1` aur `3 2`).

Function `photoLine(n, d, k)` likho (Python aur C me: `photo_line`) jo left se right ranks lautaye.
