**Bulbs ke har block ke glow ka total nikaalo, modulo 1000000007.**

- Ek line me `n` bulbs hain, aur bulb `i` ka ek **colour code** `a[i]` hai.
- Block paas paas wale bulbs ka set hai. Wo unke codes ka **bitwise XOR** `X` dikhata hai, aur uska glow `X × X` hai.
- **Har** block ek baar gina jaata hai: pehle aur aakhri bulb ka har choice, ek bulb wale blocks bhi.

Function `glowBill(n, a)` likho (Python aur C me: `glow_bill`) jo ye total modulo 1000000007 lautaye.
