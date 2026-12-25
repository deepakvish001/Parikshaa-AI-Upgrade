Diwali ki ek light strip me `n` bulbs ek line me hain, aur bulb `i` ka ek **colour code** `a[i]` hai.

Jab paas paas wale bulbs ka ek block jalta hai to wo ek mila hua rang dikhata hai: unke codes ka **bitwise XOR** `X`. Us block ka glow `X × X` hai.

Electrician **har** block ek baar chalata hai: pehle aur aakhri bulb ka har choice, ek bulb wale blocks bhi. **Un sabke glow ka total nikaalo, modulo 1000000007.**

Function `glowBill(n, a)` likho (Python aur C me: `glow_bill`) jo ye total modulo 1000000007 lautaye.
