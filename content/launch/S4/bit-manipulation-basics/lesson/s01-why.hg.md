Computer har whole number ko **bits** ki ek row ki tarah rakhta hai: 0s aur 1s. Zyada tar time tum unke baare me sochte hi nahi. Par kuch problems tab chhoti aur tez ban jaati hain jab tum seedha bits ko dekhte ho.

- **Chhoti cheezon ka set 1 number me.** Hafte ke 7 din, ek app ke 20 features, ek panel ke 30 switches: har cheez 1 bit hai, aur poora set 1 integer hai. Cheez jodna, hatana aur poochhna "kya ye hai?" har ek 1 step leta hai.
- **XOR se pairs cancel karna.** Har value 2 baar aati hai sirf ek ko chhod kar? Sabka XOR lo aur pairs cancel ho jaate hain. Na sort, na hash map, memory me sirf 1 variable.
- **Tez ginti.** Kitne bits 1 hain, sabse neeche ka 1 kahan hai, sabse upar ka 1 kahan hai: har ek aksar 1 machine instruction hai, C++ me `__builtin_popcountll` aur Java me `Long.bitCount` se.
- **Powers of two.** "Kya x power of two hai?" 1 line hai: `x > 0 && (x & (x - 1)) == 0`.
- **Iske baad ke chapters.** Masks ki tarah subsets, bitmask DP, Fenwick trees (`i & -i`) aur fast power (exponent ke bits) sab isi chapter par khade hain.

Interviewers ko bit questions pasand hain kyunki wo chhote hote hain, aur dikhate hain ki tum jaante ho ya nahi ki numbers memory me sach me kaise baithte hain. Contests bits ko easy problems (rating 800 se 1200) me main idea ki tarah aur hard problems me tool ki tarah use karte hain.

Shuru se 3 rules yaad rakho. Tum inhe har section me use karoge.

1. **Bits 0 se gine jaate hain.** Bit 0 sabse neeche ka hai aur uski value 1 hai; bit i ki value 2^i hai. Hum bit 0 ko daayen likhte hain, units digit ki tarah.
2. **Shift se pehle type check karo.** 32-bit `int` par `1 << 40` dono languages me galat hai. 64-bit kaam ke liye C++ me `1LL << 40` aur Java me `1L << 40` likho.
3. **Bit operators ke around brackets lagao.** C++ aur Java me `&`, `|` aur `^` `==` se kamzor bandhte hain, to `x & 1 == 0` ka matlab wo nahi jo dikhta hai.

Chapter is order me chalta hai: binary aur negative numbers, 6 operators, ek time par 1 bit, XOR, 2 tricks `x & (x - 1)` aur `x & -x` built-in counts ke saath, aur phir shift ke jaal. Uske baad hal kiye udaharan, ek dry run, C++ aur Java ke fark, aam galtiyan, interview sawaal aur ek saar aate hain.
