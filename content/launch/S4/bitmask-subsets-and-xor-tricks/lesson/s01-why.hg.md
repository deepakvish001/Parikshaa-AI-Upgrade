Pichhle chapter ne tools sikhaaye: `&`, `|`, `^`, shifts, `x & (x - 1)` aur `x & -x`. Ye chapter unhe kaam par lagata hai. Ye un 6 ideas ke baare me hai jo contests aur interviews me baar baar aate hain, aur har ek bas kuch lines ka code hai.

- **Har subset 1 number ki tarah.** n ≤ 20 items ke saath har subset 0 se 2^n − 1 tak ka ek mask hai. Masks par ek seedha `for` loop har subset par ek baar jaata hai. Na recursion, na stack.
- **Saare subset sums 2^n steps me.** Ek mask ka sum ek chhote mask ka sum plus 1 item hai. To saare 2^n sums ka table har mask par 1 step leta hai, n nahi.
- **Submasks.** "Is subset ka har subset" 1 chhota loop hai, `s = (s - 1) & m`. Saare masks par iski cost 3^n hai, 4^n nahi.
- **Prefix XOR.** Ye tum prefix sums ke saath mil chuke ho. Yahan hum 1 se n tak ka XOR O(1) me jodte hain, aur ye nazariya ki ek stretch bas prefixes ka ek pair hai.
- **Upar ke bit se greedy.** Bit b ki value uske neeche ke saare bits milakar se zyada hai. To sabse bada AND ya OR ek baar me 1 bit karke banta hai, upar se.
- **Har bit alag.** Saare pairs ya saare stretches par ANDs, ORs ya XORs ka jod 30 chhote counting problems me toot jaata hai, har bit ke liye 1.

**Gray code** par ek chhota section bhi hai, saare 2^n masks ka ek aisa order jahan har step theek 1 bit badalta hai.

Ye kyun maayne rakhta hai? Bahut se problems constraints me n ≤ 20 ya n ≤ 15 kehte hain. Wo number ek sandesh hai: "saare subsets try karo". 2^20 lagbhag 10^6 hai, to saare masks par loop, har ek par thoda kaam, tez hai. Doosri taraf, bahut se problems me n 2 · 10^5 tak hota hai aur wo saare pairs ya saare stretches ke baare me poochhte hain. Lagbhag 2 · 10^10 pairs hote hain, ghoomne ke liye bahut zyada. Ek baar me 1 bit dekhne se kaam lagbhag 30 · n reh jaata hai.

Pichhle chapter ke 3 rules yaad rakho. **Bits 0 se gine jaate hain**, aur mask ka bit i matlab item i. **Shift se pehle type check karo**: `int` me n ≤ 30 ke liye `1 << n` theek hai, uske aage C++ me `1LL` aur Java me `1L` lo. **Bit operators ke around brackets lagao.**

Ye chapter kya cover nahi karta: binary trie (ek pair ke sabse bade XOR ke liye), SOS DP (saare submasks par ek saath sums) aur bitmask DP. Wo baad ke stages me aate hain aur jo tum yahan seekhte ho uspar khade hain.
